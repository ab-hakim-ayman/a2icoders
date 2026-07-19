import I18n from "@/shared/components/I18n";
import { NextRequest } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { teamMemberService } from "@/features/team-member/server";
import { UpdateTeamMemberSchema } from "@/features/team-member";
import type { UpdateTeamMemberSchemaType } from "@/features/team-member";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(_request, async () => {
    const { id } = await params;
    const member = await teamMemberService.getById(id);
    return ApiResponse.success(member, "Team member retrieved");
  });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(request, async () => {
    const body = await validateBody<UpdateTeamMemberSchemaType>(request, UpdateTeamMemberSchema);
    const { id } = await params;
    const member = await teamMemberService.update(id, body);
    return ApiResponse.success(member, "Team member updated");
  });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return ApiServer.admin(_request, async () => {
    const { id } = await params;
    await teamMemberService.delete(id);
    return ApiResponse.noContent("Team member deleted");
  });
}
