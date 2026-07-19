import { NextRequest, NextResponse } from "next/server";
import { ApiServer } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { quoteService } from "@/features/quote/server";

export async function GET(request: NextRequest) {
  return ApiServer.cachedPublic(request, "public:quotes:featured", async () => {
    const result = await quoteService.getFeatured();
    return NextResponse.json(ApiResponse.success(result, "Featured leadership quotes loaded"), {
      status: 200,
    });
  });
}
