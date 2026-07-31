import { cleanupMediaAttachmentsForEntity } from "@/shared/utils/media-cleanup";
import prisma from "@/core/server/prisma";
import { Prisma } from "@prisma/client";
import { CareerQueryValidated } from "../types/career.types";

const auditUserSelect = {
  id: true,
  email: true,
  name: true,
  avatar: true,
  role: true,
  status: true,
  profile: {
    select: {
      fullName: true,
      headline: true,
      avatar: true,
      designation: true,
    },
  },
} as const satisfies Prisma.UserSelect;
export const careerRepository = {
  async findAll(params: CareerQueryValidated) {
    const { page = 1, limit = 10, search, sort, status, type, isOpen } = params;
    const where: Prisma.CareerWhereInput = {
      ...(search && {
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { location: { contains: search, mode: "insensitive" } },
          { shortDesc: { contains: search, mode: "insensitive" } },
        ],
      }),
      ...(status !== undefined && { status }),
      ...(type && { type }),
      ...(isOpen !== undefined && { isOpen }),
    };
    let orderBy: Prisma.CareerOrderByWithRelationInput = { createdAt: "desc" };
    if (sort === "title_asc") orderBy = { title: "asc" };
    if (sort === "title_desc") orderBy = { title: "desc" };
    if (sort === "createdAt_asc") orderBy = { createdAt: "asc" };
    const [data, total] = await Promise.all([
      prisma.career.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy,
        include: {
          createdBy: { select: auditUserSelect },
          updatedBy: { select: auditUserSelect },
        },
      }),
      prisma.career.count({ where }),
    ]);
    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  },
  async findById(id: string) {
    return prisma.career.findUnique({
      where: { id },
      include: {
        createdBy: { select: auditUserSelect },
        updatedBy: { select: auditUserSelect },
      },
    });
  },
  async findBySlug(slug: string) {
    return prisma.career.findUnique({ where: { slug } });
  },
  async findPublished(limit?: number) {
    return prisma.career.findMany({
      where: {
        status: "PUBLISHED",
        isOpen: true,
        OR: [{ applicationDeadline: null }, { applicationDeadline: { gte: new Date() } }],
      },
      orderBy: { createdAt: "desc" },
      take: limit,
      include: {
        createdBy: { select: auditUserSelect },
      },
    });
  },
  async create(data: Prisma.CareerCreateInput) {
    return prisma.career.create({
      data,
      include: {
        createdBy: { select: auditUserSelect },
        updatedBy: { select: auditUserSelect },
      },
    });
  },
  async update(id: string, data: Prisma.CareerUpdateInput) {
    return prisma.career.update({
      where: { id },
      data,
      include: {
        createdBy: { select: auditUserSelect },
        updatedBy: { select: auditUserSelect },
      },
    });
  },
  async softDelete(id: string) {
    return prisma.career.update({
      where: { id },
      data: { status: "ARCHIVED", archivedAt: new Date() },
    });
  },
  async hardDelete(id: string) {
    return prisma.$transaction(async (tx) => {
      await cleanupMediaAttachmentsForEntity(tx, "career", id);
      return tx.career.delete({ where: { id } });
    });
  },
};
