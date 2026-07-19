import { NextRequest } from "next/server";
import { ApiServer, validateBody, validateQuery } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { teamMemberService } from "@/features/team-member/server";
import {
  TeamMemberQuerySchema,
  CreateTeamMemberSchema,
} from "@/features/team-member";
import type {
  TeamMemberQuerySchemaType,
  CreateTeamMemberSchemaType,
} from "@/features/team-member";

export async function GET(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const query = validateQuery<TeamMemberQuerySchemaType>(request.nextUrl, TeamMemberQuerySchema);
    const result = await teamMemberService.getAll(query);
    return ApiResponse.paginated(
      result.data,
      {
        page: result.meta.page,
        limit: result.meta.limit,
        total: result.meta.total,
        totalPages: result.meta.totalPages,
      },
      "Team members retrieved"
    );
  });
}

export async function POST(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const body = await validateBody<CreateTeamMemberSchemaType>(request, CreateTeamMemberSchema);
    const member = await teamMemberService.create(body);
    return ApiResponse.created(member, "Team member created");
  });
}
