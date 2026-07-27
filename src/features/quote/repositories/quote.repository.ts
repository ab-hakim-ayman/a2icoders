import I18n from "@/shared/components/I18n";
import { Status } from "@/shared/types/enums";
import prisma from "@/core/server/prisma";
import { Prisma } from "@prisma/client";
import { cleanupMediaAttachmentsForEntity } from "@/shared/utils/media-cleanup";

import type {
  QuoteQueryValidated,
  QuoteResolvedPayload,
  QuoteReorderPayload,
} from "../types/quote.types";
const profileSelect = {
  id: true,
  fullName: true,
  headline: true,
  designation: true,
  avatar: true,
  user: {
    select: {
      id: true,
      email: true,
      name: true,
      avatar: true,
      role: true,
      status: true,
    },
  },
} as const;
const quoteSelect = {
  id: true,
  title: true,
  quote: true,
  authorProfileId: true,
  authorName: true,
  authorDesignation: true,
  authorCompany: true,
  authorPhoto: true,
  authorProfile: { select: profileSelect },
  createdById: true,
  createdBy: {
    select: {
      id: true,
      email: true,
      name: true,
      avatar: true,
      role: true,
      status: true,
    },
  },
  updatedById: true,
  updatedBy: {
    select: {
      id: true,
      email: true,
      name: true,
      avatar: true,
      role: true,
      status: true,
    },
  },
  type: true,
  isFeatured: true,
  status: true,
  publishedAt: true,
  archivedAt: true,
  order: true,
  createdAt: true,
  updatedAt: true,
} as const;
function buildOrderBy(sort: QuoteQueryValidated["sort"]): Prisma.QuoteOrderByWithRelationInput {
  if (sort === "createdAt_asc") return { createdAt: "asc" };
  if (sort === "order_desc") return { order: "desc" };
  if (sort === "quote_asc") return { quote: "asc" };
  if (sort === "quote_desc") return { quote: "desc" };
  return { order: "asc" };
}
function buildWhere(
  params: Pick<QuoteQueryValidated, "search" | "type" | "status" | "isFeatured">
): Prisma.QuoteWhereInput {
  return {
    ...(params.search && {
      OR: [
        { title: { contains: params.search, mode: "insensitive" } },
        { quote: { contains: params.search, mode: "insensitive" } },
        { authorName: { contains: params.search, mode: "insensitive" } },
        { authorDesignation: { contains: params.search, mode: "insensitive" } },
        { authorCompany: { contains: params.search, mode: "insensitive" } },
        {
          authorProfile: {
            fullName: { contains: params.search, mode: "insensitive" },
          },
        },
      ],
    }),
    ...(params.type && { type: params.type }),
    ...(params.status !== undefined && {
      status: params.status,
    }),
    ...(params.isFeatured !== undefined && { isFeatured: params.isFeatured }),
  };
}
export const quoteRepository = {
  async findAll(params: QuoteQueryValidated) {
    const { page = 1, limit = 10 } = params;
    const where = buildWhere(params);
    const [data, total] = await Promise.all([
      prisma.quote.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: buildOrderBy(params.sort),
        select: quoteSelect,
      }),
      prisma.quote.count({ where }),
    ]);
    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  },
  async findById(id: string) {
    return prisma.quote.findUnique({
      where: { id },
      select: quoteSelect,
    });
  },
  async findPublished(params: Partial<QuoteQueryValidated> = {}) {
    const where = buildWhere({
      search: params.search,
      type: params.type,
      status: "PUBLISHED",
    });
    const data = await prisma.quote.findMany({
      where: { ...where, status: "PUBLISHED" },
      orderBy: [{ isFeatured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
      select: quoteSelect,
    });
    return { data };
  },
  async findFeatured() {
    return prisma.quote.findMany({
      where: { status: "PUBLISHED", isFeatured: true },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      select: quoteSelect,
    });
  },
  async create(data: QuoteResolvedPayload) {
    return prisma.quote.create({
      data: {
        title: data.title || null,
        quote: data.quote,
        authorProfileId: data.authorProfileId,
        authorName: data.authorName,
        authorDesignation: data.authorDesignation || null,
        authorCompany: data.authorCompany || null,
        authorPhoto: data.authorPhoto || null,
        createdById: data.createdById,
        updatedById: data.updatedById || data.createdById,
        type: data.type,
        isFeatured: data.isFeatured,
        status: data.status,
        publishedAt: data.status === "PUBLISHED" ? new Date() : null,
        archivedAt: data.status === "ARCHIVED" ? new Date() : null,
        order: data.order,
      },
      select: quoteSelect,
    });
  },
  async update(id: string, data: QuoteResolvedPayload) {
    const existing = await prisma.quote.findUnique({
      where: { id },
      select: { status: true },
    });
    return prisma.quote.update({
      where: { id },
      data: {
        title: data.title || null,
        quote: data.quote,
        authorProfileId: data.authorProfileId,
        authorName: data.authorName,
        authorDesignation: data.authorDesignation || null,
        authorCompany: data.authorCompany || null,
        authorPhoto: data.authorPhoto || null,
        ...(data.createdById !== null && { createdById: data.createdById }),
        ...(data.updatedById !== null && { updatedById: data.updatedById }),
        type: data.type,
        isFeatured: data.isFeatured,
        status: data.status,
        ...(data.status === "PUBLISHED" && existing?.status !== "PUBLISHED"
          ? { publishedAt: new Date() }
          : {}),
        ...(data.status === "ARCHIVED" && existing?.status !== "ARCHIVED"
          ? { archivedAt: new Date() }
          : {}),
        order: data.order,
      },
      select: quoteSelect,
    });
  },
  async delete(id: string) {
    await prisma.$transaction(async (tx) => {
      await cleanupMediaAttachmentsForEntity(tx, "quote", id);
      await tx.quote.delete({ where: { id } });
    });
    return { deleted: true };
  },
  async publish(id: string, status: import("@prisma/client").Status, updatedById?: string | null) {
    return prisma.quote.update({
      where: { id },
      data: {
        status,
        publishedAt: status === "PUBLISHED" ? new Date() : null,
        archivedAt: status === "ARCHIVED" ? new Date() : null,
        ...(updatedById !== undefined ? { updatedById } : {}),
      },
      select: quoteSelect,
    });
  },
  async feature(id: string, isFeatured: boolean, updatedById?: string | null) {
    return prisma.quote.update({
      where: { id },
      data: {
        isFeatured,
        ...(updatedById !== undefined ? { updatedById } : {}),
      },
      select: quoteSelect,
    });
  },
  async reorder(items: QuoteReorderPayload["items"], updatedById?: string | null) {
    await prisma.$transaction(
      items.map((item) =>
        prisma.quote.update({
          where: { id: item.id },
          data: {
            order: item.order,
            ...(updatedById !== undefined ? { updatedById } : {}),
          },
        })
      )
    );
    return { reordered: true };
  },
};
