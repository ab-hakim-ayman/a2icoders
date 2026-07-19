import I18n from "@/shared/components/I18n";
import { NextRequest } from "next/server";
import { ApiServer } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { careerService } from "@/features/career/server";

export async function GET(request: NextRequest) {
  return ApiServer.cachedPublic(request, "careers", async () => {
    const limit = parseInt(request.nextUrl.searchParams.get("limit") || "0");
    const result = await careerService.getPublished(limit || undefined);
    return ApiResponse.success(result, "Careers retrieved");
  });
}
