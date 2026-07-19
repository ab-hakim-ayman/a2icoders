import { PrismaClient, SubscriptionStatus } from "@prisma/client";
import { TOTAL } from "./seed-data";

export default async function seedNewsletters(prisma: PrismaClient) {
  console.log("Seeding Newsletters...");

  await prisma.newsletter.createMany({
    data: Array.from({ length: TOTAL }, (_, index) => ({
      email: `subscriber${String(index + 1).padStart(2, "0")}@example.com`,
      status:
        index === 14
          ? SubscriptionStatus.ARCHIVED
          : index % 5 === 0
            ? SubscriptionStatus.UNSUBSCRIBED
            : SubscriptionStatus.SUBSCRIBED,
      subscribedAt: new Date(2024, index % 12, Math.min(28, 1 + index)),
      unsubscribedAt: index % 5 === 0 ? new Date(2024, index % 12, Math.min(28, 15 + index)) : null,
      archivedAt: index === 14 ? new Date(2024, 11, 31) : null,
    })),
  });
}
