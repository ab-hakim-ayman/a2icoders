import { NextRequest, NextResponse } from "next/server";
import { ApiServer, validateBody, validateQuery } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { ApiResponse } from "@/core/server/http/response";
import { careerService } from "@/features/career/server";
import { CareerQuerySchema, CreateCareerSchema } from "@/features/career";
import type {
  CareerQuerySchemaType,
  CreateCareerSchemaType,
} from "@/features/career";

export async function GET(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const query = validateQuery<CareerQuerySchemaType>(request.nextUrl, CareerQuerySchema);
    const result = await careerService.getAll(query);
    return ApiResponse.paginated(
      result.data,
      {
        page: result.meta.page,
        limit: result.meta.limit,
        total: result.meta.total,
        totalPages: result.meta.totalPages,
      },
      "Careers retrieved"
    );
  });
}

export async function POST(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const actor = (await getCurrentUser(request))!;
    const body = await validateBody<CreateCareerSchemaType>(request, CreateCareerSchema);
    const career = await careerService.create(body, actor.id);
    return ApiResponse.created(career, "Career created");
  });
}
