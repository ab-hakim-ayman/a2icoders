import { PrismaClient, QuoteType, Status } from "@prisma/client";
import { TOPICS, PEOPLE, cycle } from "./seed-data";

export default async function seedQuotes(
  prisma: PrismaClient,
  users?: Array<{ id: string }>,
  profiles?: Array<{
    id: string;
    fullName: string | null;
    designation: string | null;
    avatar: string | null;
  }>
) {
  console.log("Seeding Quotes...");

  if (!users || users.length < 2) return;

  await prisma.quote.createMany({
    data: TOPICS.map((topic, index) => ({
      title: `${topic.title} Message`,
      quote: `We believe ${topic.title.toLowerCase()} should feel clear, practical, and durable.`,
      authorProfileId: profiles?.[index % profiles.length]?.id ?? null,
      authorName: profiles?.[index]?.fullName ?? PEOPLE[index].name,
      authorDesignation: profiles?.[index]?.designation ?? null,
      authorPhoto: profiles?.[index]?.avatar ?? null,
      authorCompany: "A2ICoders",
      createdById: users[0].id,
      updatedById: users[(index + 1) % users.length].id,
      type: cycle(
        [
          QuoteType.FOUNDER_MESSAGE,
          QuoteType.LEADERSHIP,
          QuoteType.VISION,
          QuoteType.CULTURE,
          QuoteType.GENERAL,
        ],
        index
      ),
      isFeatured: index < 4,
      status: Status.PUBLISHED,
      order: index + 1,
    })),
  });
}
