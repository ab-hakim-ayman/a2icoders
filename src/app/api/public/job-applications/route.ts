import { NextRequest } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { careerService } from "@/features/career/server";
import { CreateJobApplicationSchema } from "@/features/career";
import type { CreateJobApplicationSchemaType } from "@/features/career";

export async function POST(request: NextRequest) {
  return ApiServer.public(request, async () => {
    const body = await validateBody<CreateJobApplicationSchemaType>(
      request,
      CreateJobApplicationSchema
    );
    const application = await careerService.submitApplication(body);
    return ApiResponse.created(application, "Application submitted");
  });
}
