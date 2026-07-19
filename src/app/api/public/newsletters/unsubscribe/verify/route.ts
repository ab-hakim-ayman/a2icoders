import { NextRequest } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { enforceRequestRateLimit } from "@/core/server/rate-limiter";
import { VerifyUnsubscribeSchema } from "@/features/newsletter";
import { newsletterService } from "@/features/newsletter/server";
import { ApiResponse } from "@/core/server/http/response";
import type { VerifyUnsubscribeSchemaType } from "@/features/newsletter";

export async function POST(request: NextRequest) {
  return ApiServer.public(request, async () => {
    await enforceRequestRateLimit(
      request,
      "public:newsletter_unsubscribe_verify",
      10 * 60 * 1000,
      10,
      "Too many verification attempts. Please try again later."
    );

    const body = await validateBody<VerifyUnsubscribeSchemaType>(request, VerifyUnsubscribeSchema);
    const result = await newsletterService.verifyUnsubscribe(body.email, body.token);
    return ApiResponse.success(result, "Unsubscribed successfully");
  });
}
