import prisma from "@/core/server/prisma";
import { Prisma } from "@prisma/client";
import { cleanupMediaAttachmentsForEntity } from "@/shared/utils/media-cleanup";
import { TeamQueryValidated } from "../types/team.types";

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
const teamMemberSelect = {
  id: true,
  teamId: true,
  userId: true,
  role: true,
  order: true,
  isVisible: true,
  createdAt: true,
  updatedAt: true,
  user: {
    select: {
      id: true,
      email: true,
      name: true,
      avatar: true,
      phone: true,
      role: true,
      status: true,
      isVerified: true,
      profile: {
        select: {
          fullName: true,
          headline: true,
          bio: true,
          avatar: true,
          designation: true,
        },
      },
    },
  },
} as const satisfies Prisma.TeamMemberSelect;
const teamListSelect = {
  id: true,
  title: true,
  slug: true,
  shortDesc: true,
  type: true,
  order: true,
  status: true,
  archivedAt: true,
  createdAt: true,
  updatedAt: true,
  _count: { select: { members: true } },
} as const satisfies Prisma.TeamSelect;
function buildOrderBy(sort: TeamQueryValidated["sort"]): Prisma.TeamOrderByWithRelationInput[] {
  if (sort === "title_asc") return [{ title: "asc" }];
  if (sort === "title_desc") return [{ title: "desc" }];
  if (sort === "type_asc") return [{ type: "asc" }, { order: "asc" }];
  if (sort === "type_desc") return [{ type: "desc" }, { order: "asc" }];
  if (sort === "order_desc") return [{ order: "desc" }];
  if (sort === "createdAt_desc") return [{ createdAt: "desc" }];
  if (sort === "createdAt_asc") return [{ createdAt: "asc" }];
  return [{ order: "asc" }, { createdAt: "desc" }];
}
function buildWhere(
  params: Pick<TeamQueryValidated, "search" | "type" | "status">
): Prisma.TeamWhereInput {
  const { search, type, status } = params;
  return {
    ...(search && {
      OR: [
        { title: { contains: search, mode: "insensitive" } },
        { slug: { contains: search, mode: "insensitive" } },
        { shortDesc: { contains: search, mode: "insensitive" } },
      ],
    }),
    ...(type && { type }),
    ...(status !== undefined && { status }),
  };
}
export const teamRepository = {
  async findAll(params: TeamQueryValidated) {
    const { page = 1, limit = 10 } = params;
    const where = buildWhere(params);
    const [data, total] = await Promise.all([
      prisma.team.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: buildOrderBy(params.sort),
        select: teamListSelect,
      }),
      prisma.team.count({ where }),
    ]);
    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  },
  async findById(id: string) {
    return prisma.team.findUnique({
      where: { id },
      include: {
        members: {
          where: { isVisible: true },
          orderBy: { order: "asc" },
          select: teamMemberSelect,
        },
        createdBy: { select: auditUserSelect },
        updatedBy: { select: auditUserSelect },
      },
    });
  },
  async findBySlug(slug: string) {
    return prisma.team.findUnique({
      where: { slug },
      include: {
        members: {
          where: {
            isVisible: true,
            user: {
              status: "ACTIVE",
              profile: { is: { isPublic: true } },
            },
          },
          orderBy: { order: "asc" },
          select: teamMemberSelect,
        },
      },
    });
  },
  async findPublished(limit?: number) {
    return prisma.team.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      take: limit,
      include: {
        members: {
          where: {
            isVisible: true,
            user: {
              status: "ACTIVE",
              profile: { is: { isPublic: true } },
            },
          },
          orderBy: { order: "asc" },
          select: teamMemberSelect,
        },
      },
    });
  },
  async create(data: Prisma.TeamCreateInput) {
    return prisma.team.create({
      data,
      include: {
        members: { orderBy: { order: "asc" }, select: teamMemberSelect },
        createdBy: { select: auditUserSelect },
        updatedBy: { select: auditUserSelect },
      },
    });
  },
  async update(id: string, data: Prisma.TeamUpdateInput) {
    return prisma.team.update({
      where: { id },
      data,
      include: {
        members: { orderBy: { order: "asc" }, select: teamMemberSelect },
        createdBy: { select: auditUserSelect },
        updatedBy: { select: auditUserSelect },
      },
    });
  },
  async softDelete(id: string) {
    return prisma.team.update({
      where: { id },
      data: { status: "ARCHIVED", archivedAt: new Date(), publishedAt: null },
      include: {
        members: { orderBy: { order: "asc" }, select: teamMemberSelect },
        createdBy: { select: auditUserSelect },
        updatedBy: { select: auditUserSelect },
      },
    });
  },
  async hardDelete(id: string) {
    return prisma.$transaction(async (tx) => {
      await cleanupMediaAttachmentsForEntity(tx, "team", id);
      return tx.team.delete({ where: { id } });
    });
  },
};
