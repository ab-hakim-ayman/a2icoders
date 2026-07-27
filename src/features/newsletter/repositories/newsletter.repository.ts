import prisma from "@/core/server/prisma";
import { Prisma } from "@prisma/client";
import { NewsletterQueryValidated } from "../types/newsletter.types";

export const newsletterRepository = {
  async findAll(params: NewsletterQueryValidated) {
    const { page = 1, limit = 10, search, sort, status } = params;

    const where: Prisma.NewsletterWhereInput = {
      ...(search && {
        OR: [{ email: { contains: search, mode: "insensitive" } }],
      }),
      ...(status && { status }),
    };

    let orderBy: Prisma.NewsletterOrderByWithRelationInput = {
      createdAt: "desc",
    };
    if (sort === "email_asc") orderBy = { email: "asc" };
    if (sort === "email_desc") orderBy = { email: "desc" };
    if (sort === "createdAt_asc") orderBy = { createdAt: "asc" };

    const [data, total] = await Promise.all([
      prisma.newsletter.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy,
      }),
      prisma.newsletter.count({ where }),
    ]);

    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  },

  async findById(id: string) {
    return prisma.newsletter.findUnique({ where: { id } });
  },

  async findByEmail(email: string) {
    return prisma.newsletter.findUnique({ where: { email } });
  },

  async create(data: Prisma.NewsletterCreateInput) {
    return prisma.newsletter.create({ data });
  },

  async update(id: string, data: Prisma.NewsletterUpdateInput) {
    return prisma.newsletter.update({ where: { id }, data });
  },

  async softDelete(id: string) {
    return prisma.newsletter.update({
      where: { id },
      data: { status: "ARCHIVED", archivedAt: new Date() },
    });
  },

  async hardDelete(id: string) {
    return prisma.newsletter.delete({ where: { id } });
  },

  async unsubscribe(email: string) {
    return prisma.newsletter.update({
      where: { email },
      data: { status: "UNSUBSCRIBED", unsubscribedAt: new Date() },
    });
  },
};
