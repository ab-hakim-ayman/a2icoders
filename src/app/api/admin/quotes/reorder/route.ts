import { NextRequest, NextResponse } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { ApiResponse } from "@/core/server/http/response";
import {
  QuoteReorderSchema,
  type QuoteReorderSchemaType,
} from "@/features/quote";
import { quoteService } from "@/features/quote/server";

export async function PATCH(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const actor = (await getCurrentUser(request))!;
    const payload = await validateBody<QuoteReorderSchemaType>(request, QuoteReorderSchema);
    const result = await quoteService.reorder(payload, actor?.id ?? null, { request });
    return NextResponse.json(ApiResponse.success(result, "Leadership quotes reordered"), {
      status: 200,
    });
  });
}
