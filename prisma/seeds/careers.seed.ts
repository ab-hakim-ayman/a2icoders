import { PrismaClient, Status } from "@prisma/client";
import { CAREERS, TECH_STACK, cycle } from "./seed-data";

export default async function seedCareers(prisma: PrismaClient, users?: Array<{ id: string }>) {
  console.log("Seeding Careers...");

  if (!users) return;
  await prisma.career.createMany({
    data: CAREERS.map((career, index) => ({
      title: career.title,
      slug: career.slug,
      location: career.location,
      type: career.type,
      shortDesc: career.shortDesc,
      contentJson: {
        blocks: [
          { type: "paragraph", content: career.shortDesc },
          {
            type: "paragraph",
            content: `Experience with ${cycle(TECH_STACK, index).title} and collaborative delivery.`,
          },
        ],
      },
      salaryRange: index % 2 === 0 ? "$3,000 - $6,000" : "$6,000 - $10,000",
      status: index < 12 ? Status.PUBLISHED : Status.ARCHIVED,
      createdById: users[index % users.length].id,
      updatedById: users[(index + 1) % users.length].id,
    })),
  });
}
