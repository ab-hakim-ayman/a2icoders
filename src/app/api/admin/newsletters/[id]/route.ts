import I18n from "@/shared/components/I18n";

import { NextRequest } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { UpdateNewsletterSchema } from "@/features/newsletter";
import { newsletterService } from "@/features/newsletter/server";
import { ApiResponse } from "@/core/server/http/response";
import type { UpdateNewsletterSchemaType } from "@/features/newsletter";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const subscriber = await newsletterService.getById(id);
    return ApiResponse.success(subscriber, "Subscriber retrieved");
  });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    const body = await validateBody<UpdateNewsletterSchemaType>(request, UpdateNewsletterSchema);
    const subscriber = await newsletterService.update(id, body);
    return ApiResponse.success(subscriber, "Subscriber updated");
  });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return ApiServer.admin(request, async () => {
    const { id } = await params;
    await newsletterService.delete(id);
    return ApiResponse.noContent("Subscriber archived");
  });
}
