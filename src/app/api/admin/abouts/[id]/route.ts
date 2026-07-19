import I18n from "@/shared/components/I18n";

import { NextRequest, NextResponse } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { UpdateAboutSchema } from "@/features/about";
import { aboutService } from "@/features/about/server";
import { ApiResponse } from "@/core/server/http/response";
import type { UpdateAboutSchemaType } from "@/features/about";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const about = await aboutService.getById(id);
    return ApiResponse.success(about, "About retrieved");
  });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const actor = (await getCurrentUser(request))!;
    const body = await validateBody<UpdateAboutSchemaType>(request, UpdateAboutSchema);
    const about = await aboutService.update(id, body, actor.id);
    return ApiResponse.success(about, "About updated");
  });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const actor = (await getCurrentUser(request))!;
    await aboutService.delete(id, actor.id);
    return ApiResponse.noContent("About deleted");
  });
}
