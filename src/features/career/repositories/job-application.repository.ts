import { ApplicationStatus } from "@/shared/types/enums";
import prisma from "@/core/server/prisma";
import type { Prisma } from "@prisma/client";

export interface JobApplicationQueryParams {
  page: number;
  limit: number;
  search?: string;
  sort?: string;
  status?: ApplicationStatus;
  careerId?: string;
}
export const jobApplicationRepository = {
  async create(data: Prisma.JobApplicationCreateInput) {
    return prisma.jobApplication.create({ data });
  },
  async findAll(params: JobApplicationQueryParams) {
    const { page = 1, limit = 10, search, sort, status, careerId } = params;
    const where: Prisma.JobApplicationWhereInput = {
      ...(search && {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
          { phone: { contains: search, mode: "insensitive" } },
        ],
      }),
      ...(status && { status: status as ApplicationStatus }),
      ...(careerId && { careerId }),
    };
    let orderBy: Prisma.JobApplicationOrderByWithRelationInput = {
      createdAt: "desc",
    };
    if (sort === "createdAt_asc") orderBy = { createdAt: "asc" };
    if (sort === "name_asc") orderBy = { name: "asc" };
    if (sort === "name_desc") orderBy = { name: "desc" };
    if (sort === "status_asc") orderBy = { status: "asc" };
    if (sort === "status_desc") orderBy = { status: "desc" };
    const [data, total] = await Promise.all([
      prisma.jobApplication.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy,
        include: { career: true },
      }),
      prisma.jobApplication.count({ where }),
    ]);
    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  },
  async findById(id: string) {
    return prisma.jobApplication.findUnique({
      where: { id },
      include: { career: true },
    });
  },
  async findByCareerAndEmail(careerId: string, email: string) {
    return prisma.jobApplication.findFirst({
      where: { careerId, email },
    });
  },
  async updateStatus(id: string, status: ApplicationStatus) {
    const data: Prisma.JobApplicationUpdateInput = { status };
    if (status === "REVIEWED") data.reviewedAt = new Date();
    if (status === "PENDING") data.reviewedAt = null;
    return prisma.jobApplication.update({ where: { id }, data });
  },
  async delete(id: string) {
    return prisma.jobApplication.delete({ where: { id } });
  },
};
