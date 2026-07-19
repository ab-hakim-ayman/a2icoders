import { PrismaClient, Status } from "@prisma/client";
import { TEAM_NAMES } from "./seed-data";

export default async function seedTeams(prisma: PrismaClient, users?: Array<{ id: string }>) {
  console.log("Seeding Teams...");

  if (!users || users.length < 2) return;

  await prisma.team.createMany({
    data: TEAM_NAMES.map((team, index) => ({
      title: team.title,
      slug: team.slug,
      shortDesc: team.shortDesc,
      type: team.type,
      order: index + 1,
      status: Status.PUBLISHED,
      createdById: users[0].id,
      updatedById: users[1].id,
    })),
  });
}
