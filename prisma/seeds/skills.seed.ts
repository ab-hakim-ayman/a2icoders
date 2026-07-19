import { PrismaClient, Status } from "@prisma/client";
import { TECH_STACK, buildImage, slugify } from "./seed-data";

export default async function seedSkills(prisma: PrismaClient) {
  console.log("Seeding Skills...");

  await prisma.skill.createMany({
    data: TECH_STACK.map((tech) => ({
      title: tech.title,
      shortDesc: `${tech.category} skill with ${tech.experience} years of visible experience.`,
      icon: buildImage("skills", slugify(tech.title), "svg"),
      order: tech.experience,
      status: Status.PUBLISHED,
    })),
  });
}
