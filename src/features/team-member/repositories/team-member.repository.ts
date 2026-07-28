import prisma from "@/core/server/prisma";
import { Prisma } from "@prisma/client";
import { TeamMemberQueryValidated } from "../types/team-member.types";

const teamSummarySelect = {
  id: true,
  title: true,
  slug: true,
  type: true,
} as const satisfies Prisma.TeamSelect;
const userSummarySelect = {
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
      experienceYears: true,
      skills: { select: { id: true, title: true, icon: true } },
      githubUrl: true,
      linkedinUrl: true,
      portfolioUrl: true,
      isPublic: true,
    },
  },
} as const satisfies Prisma.UserSelect;
const memberSelect = {
  id: true,
  teamId: true,
  userId: true,
  role: true,
  order: true,
  isVisible: true,
  createdAt: true,
  updatedAt: true,
  team: { select: teamSummarySelect },
  user: { select: userSummarySelect },
} as const satisfies Prisma.TeamMemberSelect;
function buildOrderBy(
  sort: TeamMemberQueryValidated["sort"]
): Prisma.TeamMemberOrderByWithRelationInput[] {
  if (sort === "order_desc") return [{ order: "desc" }, { createdAt: "desc" }];
  if (sort === "createdAt_desc") return [{ createdAt: "desc" }];
  if (sort === "createdAt_asc") return [{ createdAt: "asc" }];
  if (sort === "fullName_desc")
    return [{ user: { profile: { fullName: "desc" } } }, { createdAt: "desc" }];
  if (sort === "fullName_asc")
    return [{ user: { profile: { fullName: "asc" } } }, { createdAt: "desc" }];
  return [{ order: "asc" }, { createdAt: "desc" }];
}
function buildWhere(
  params: Pick<TeamMemberQueryValidated, "search" | "teamId" | "role" | "isVisible">
): Prisma.TeamMemberWhereInput {
  const { search, teamId, role, isVisible } = params;
  return {
    ...(search && {
      OR: [
        { team: { title: { contains: search, mode: "insensitive" } } },
        { user: { email: { contains: search, mode: "insensitive" } } },
        { user: { name: { contains: search, mode: "insensitive" } } },
        {
          user: {
            profile: {
              is: { fullName: { contains: search, mode: "insensitive" } },
            },
          },
        },
        {
          user: {
            profile: {
              is: { headline: { contains: search, mode: "insensitive" } },
            },
          },
        },
        {
          user: {
            profile: {
              is: { designation: { contains: search, mode: "insensitive" } },
            },
          },
        },
        {
          user: {
            profile: {
              is: { skills: { some: { title: { contains: search, mode: "insensitive" } } } },
            },
          },
        },
      ],
    }),
    ...(teamId && { teamId }),
    ...(role && { role }),
    ...(isVisible !== undefined && { isVisible }),
  };
}
export const teamMemberRepository = {
  async findAll(params: TeamMemberQueryValidated) {
    const { page = 1, limit = 10 } = params;
    const where = buildWhere(params);
    const [data, total] = await Promise.all([
      prisma.teamMember.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: buildOrderBy(params.sort),
        select: memberSelect,
      }),
      prisma.teamMember.count({ where }),
    ]);
    return {
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  },
  async findById(id: string) {
    return prisma.teamMember.findUnique({
      where: { id },
      select: memberSelect,
    });
  },
  async findByTeamAndUser(teamId: string, userId: string) {
    return prisma.teamMember.findUnique({
      where: { teamId_userId: { teamId, userId } },
      select: memberSelect,
    });
  },
  async findPublished(limit?: number, teamId?: string) {
    return prisma.teamMember.findMany({
      where: {
        isVisible: true,
        ...(teamId && { teamId }),
        team: { status: "PUBLISHED" },
        user: {
          status: "ACTIVE",
          profile: { is: { isPublic: true } },
        },
      },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      take: limit,
      select: memberSelect,
    });
  },
  async create(data: Prisma.TeamMemberCreateInput) {
    return prisma.teamMember.create({ data, select: memberSelect });
  },
  async update(id: string, data: Prisma.TeamMemberUpdateInput) {
    return prisma.teamMember.update({
      where: { id },
      data,
      select: memberSelect,
    });
  },
  async softDelete(id: string) {
    return prisma.teamMember.update({
      where: { id },
      data: { isVisible: false },
      select: memberSelect,
    });
  },
  async hardDelete(id: string) {
    return prisma.teamMember.delete({ where: { id } });
  },
};
