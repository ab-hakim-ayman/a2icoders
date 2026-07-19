import { NextRequest } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { enforceRequestRateLimit } from "@/core/server/rate-limiter";
import { SubscribeSchema } from "@/features/newsletter";
import { newsletterService } from "@/features/newsletter/server";
import { ApiResponse } from "@/core/server/http/response";
import type { SubscribeSchemaType } from "@/features/newsletter";

export async function POST(request: NextRequest) {
  return ApiServer.public(request, async () => {
    await enforceRequestRateLimit(
      request,
      "public:newsletter_unsubscribe_initiate",
      10 * 60 * 1000,
      10,
      "Too many unsubscription attempts. Please try again later."
    );

    const body = await validateBody<SubscribeSchemaType>(request, SubscribeSchema);
    const result = await newsletterService.initiateUnsubscribe(body.email);
    return ApiResponse.success(result, "Unsubscribe verification code sent");
  });
}
