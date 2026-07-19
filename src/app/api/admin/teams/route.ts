import { NextRequest } from "next/server";
import { ApiServer, validateBody, validateQuery } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { ApiResponse } from "@/core/server/http/response";
import { teamService } from "@/features/team/server";
import { TeamQuerySchema, CreateTeamSchema } from "@/features/team";
import type {
  TeamQuerySchemaType,
  CreateTeamSchemaType,
} from "@/features/team";

export async function GET(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const query = validateQuery<TeamQuerySchemaType>(request.nextUrl, TeamQuerySchema);
    const result = await teamService.getAll(query);
    return ApiResponse.paginated(
      result.data,
      {
        page: result.meta.page,
        limit: result.meta.limit,
        total: result.meta.total,
        totalPages: result.meta.totalPages,
      },
      "Teams retrieved"
    );
  });
}

export async function POST(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const actor = (await getCurrentUser(request))!;
    const body = await validateBody<CreateTeamSchemaType>(request, CreateTeamSchema);
    const team = await teamService.create(body, actor.id);
    return ApiResponse.created(team, "Team created");
  });
}
