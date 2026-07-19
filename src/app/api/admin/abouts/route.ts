import { NextRequest, NextResponse } from "next/server";
import { ApiServer, validateBody, validateQuery } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { CreateAboutSchema, AboutQuerySchema } from "@/features/about";
import { aboutService } from "@/features/about/server";
import { ApiResponse } from "@/core/server/http/response";
import type {
  CreateAboutSchemaType,
  AboutQuerySchemaType,
} from "@/features/about";

export async function GET(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const query = validateQuery<AboutQuerySchemaType>(request.nextUrl, AboutQuerySchema);
    const result = await aboutService.getAll(query);
    return ApiResponse.paginated(
      result.data,
      {
        page: result.meta.page,
        limit: result.meta.limit,
        total: result.meta.total,
        totalPages: result.meta.totalPages,
      },
      "Abouts retrieved"
    );
  });
}

export async function POST(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const actor = (await getCurrentUser(request))!;
    const body = await validateBody<CreateAboutSchemaType>(request, CreateAboutSchema);
    const about = await aboutService.create(body, actor.id);
    return ApiResponse.created(about, "About created");
  });
}
