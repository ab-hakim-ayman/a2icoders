import { NextRequest, NextResponse } from "next/server";
import { ApiServer, validateQuery } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { QuoteQuerySchema, type QuoteQuerySchemaType } from "@/features/quote";
import { quoteService } from "@/features/quote/server";

export async function GET(request: NextRequest) {
  return ApiServer.cachedPublic(request, "public:quotes", async () => {
    const query = validateQuery<QuoteQuerySchemaType>(new URL(request.url), QuoteQuerySchema);
    const result = await quoteService.getPublished(query);
    return NextResponse.json(ApiResponse.success(result, "Leadership quotes loaded"), {
      status: 200,
    });
  });
}
