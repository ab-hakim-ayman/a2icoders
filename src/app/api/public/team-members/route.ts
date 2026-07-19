import I18n from "@/shared/components/I18n";
import { NextRequest } from "next/server";
import { ApiServer } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { teamMemberService } from "@/features/team-member/server";

export async function GET(request: NextRequest) {
  return ApiServer.cachedPublic(request, "team-members", async () => {
    const limit = parseInt(request.nextUrl.searchParams.get("limit") || "0");
    const teamId = request.nextUrl.searchParams.get("teamId") || undefined;
    const result = await teamMemberService.getPublished(limit || undefined, teamId);
    return ApiResponse.success(result, "Team members retrieved");
  });
}
