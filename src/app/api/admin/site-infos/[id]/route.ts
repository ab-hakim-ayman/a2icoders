import { NextRequest } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { ApiResponse } from "@/core/server/http/response";
import {
  UpdateSiteInfoSchema,
  type UpdateSiteInfoSchemaType,
} from "@/features/site-info";
import { siteInfoService } from "@/features/site-info/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const siteInfo = await siteInfoService.getById(id);
    return ApiResponse.success(siteInfo, "Site info retrieved successfully");
  });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const actor = (await getCurrentUser(request))!;
    const body = await validateBody<UpdateSiteInfoSchemaType>(request, UpdateSiteInfoSchema);
    const siteInfo = await siteInfoService.update(id, body, actor.id);
    return ApiResponse.success(siteInfo, "Site info updated successfully");
  });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    await siteInfoService.delete(id);
    return ApiResponse.success({ deleted: true }, "Site info deleted successfully");
  });
}
