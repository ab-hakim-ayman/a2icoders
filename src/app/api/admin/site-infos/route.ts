import { NextRequest } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { ApiResponse } from "@/core/server/http/response";
import {
  SiteInfoSchema,
  type SiteInfoSchemaType,
  SiteInfoQuerySchema,
} from "@/features/site-info";
import { siteInfoService } from "@/features/site-info/server";

export async function GET(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const searchParams = Object.fromEntries(request.nextUrl.searchParams.entries());
    const query = SiteInfoQuerySchema.parse(searchParams);

    const result = await siteInfoService.getAll(query);
    return ApiResponse.paginated(result.data, result.meta, "Site infos retrieved successfully");
  });
}

export async function POST(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const actor = (await getCurrentUser(request))!;
    const body = await validateBody<SiteInfoSchemaType>(request, SiteInfoSchema);
    const siteInfo = await siteInfoService.create(body, actor.id);
    return ApiResponse.created(siteInfo, "Site info created successfully");
  });
}
