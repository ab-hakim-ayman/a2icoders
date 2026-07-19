import I18n from "@/shared/components/I18n";
import { NextRequest } from "next/server";
import { ApiServer } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { teamService } from "@/features/team/server";

export async function GET(request: NextRequest) {
  return ApiServer.cachedPublic(request, "teams", async () => {
    const limit = parseInt(request.nextUrl.searchParams.get("limit") || "0");
    const result = await teamService.getPublished(limit || undefined);
    return ApiResponse.success(result, "Teams retrieved");
  });
}
