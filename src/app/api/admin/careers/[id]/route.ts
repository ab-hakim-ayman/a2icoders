import I18n from "@/shared/components/I18n";
import { NextRequest, NextResponse } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { ApiResponse } from "@/core/server/http/response";
import { careerService } from "@/features/career/server";
import { UpdateCareerSchema } from "@/features/career";
import type { UpdateCareerSchemaType } from "@/features/career";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(_request, async () => {
    const { id } = await params;
    const career = await careerService.getById(id);
    return ApiResponse.success(career, "Career retrieved");
  });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const actor = (await getCurrentUser(request))!;
    const body = await validateBody<UpdateCareerSchemaType>(request, UpdateCareerSchema);
    const career = await careerService.update(id, body, actor.id);
    return ApiResponse.success(career, "Career updated");
  });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const actor = (await getCurrentUser(request))!;
    await careerService.delete(id, actor.id);
    return ApiResponse.noContent("Career deleted");
  });
}
