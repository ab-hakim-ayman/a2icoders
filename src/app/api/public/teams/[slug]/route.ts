import { NextRequest } from "next/server";
import { ApiServer } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { teamService } from "@/features/team/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  return ApiServer.cachedPublic(_request, "teams", async () => {
    const { slug } = await params;
    const team = await teamService.getBySlug(slug);
    return ApiResponse.success(team, "Team retrieved");
  });
}
