import { NextRequest } from "next/server";
import { ApiServer, validateQuery } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { careerService } from "@/features/career/server";
import { JobApplicationQuerySchema } from "@/features/career";
import type { JobApplicationQuerySchemaType } from "@/features/career";

export async function GET(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const query = validateQuery<JobApplicationQuerySchemaType>(
      request.nextUrl,
      JobApplicationQuerySchema
    );
    const result = await careerService.getApplications(query);
    return ApiResponse.paginated(
      result.data,
      {
        page: result.meta.page,
        limit: result.meta.limit,
        total: result.meta.total,
        totalPages: result.meta.totalPages,
      },
      "Applications retrieved"
    );
  });
}
