import I18n from "@/shared/components/I18n";
import { NextRequest } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { careerService } from "@/features/career/server";
import { UpdateJobApplicationSchema } from "@/features/career";
import type { UpdateJobApplicationSchemaType } from "@/features/career";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(_request, async () => {
    const { id } = await params;
    const application = await careerService.getApplicationById(id);
    return ApiResponse.success(application, "Application retrieved");
  });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return ApiServer.admin(request, async () => {
    const body = await validateBody<UpdateJobApplicationSchemaType>(
      request,
      UpdateJobApplicationSchema
    );
    const { id } = await params;
    const application = await careerService.updateApplicationStatus(id, body);
    return ApiResponse.success(application, "Application updated");
  });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return ApiServer.admin(_request, async () => {
    const { id } = await params;
    await careerService.deleteApplication(id);
    return ApiResponse.noContent("Application deleted");
  });
}
