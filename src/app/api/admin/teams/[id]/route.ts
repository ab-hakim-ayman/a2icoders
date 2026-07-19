import I18n from "@/shared/components/I18n";
import { NextRequest } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { ApiResponse } from "@/core/server/http/response";
import { teamService } from "@/features/team/server";
import { UpdateTeamSchema } from "@/features/team";
import type { UpdateTeamSchemaType } from "@/features/team";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(_request, async () => {
    const { id } = await params;
    const team = await teamService.getById(id);
    return ApiResponse.success(team, "Team retrieved");
  });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const actor = (await getCurrentUser(request))!;
    const body = await validateBody<UpdateTeamSchemaType>(request, UpdateTeamSchema);
    const team = await teamService.update(id, body, actor.id);
    return ApiResponse.success(team, "Team updated");
  });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const actor = (await getCurrentUser(request))!;
    await teamService.delete(id, actor.id);
    return ApiResponse.noContent("Team deleted");
  });
}
