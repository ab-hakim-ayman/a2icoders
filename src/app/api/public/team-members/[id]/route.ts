import { NextRequest } from "next/server";
import { ApiServer } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { teamMemberService } from "@/features/team-member/server";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.cachedPublic(_request, "team-members", async () => {
    const { id } = await params;
    const member = await teamMemberService.getById(id);
    return ApiResponse.success(member, "Team member retrieved");
  });
}
