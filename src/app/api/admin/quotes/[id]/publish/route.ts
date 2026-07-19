import I18n from "@/shared/components/I18n";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { ApiResponse } from "@/core/server/http/response";
import { quoteService } from "@/features/quote/server";

const PublishSchema = z.object({ status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]) });

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return ApiServer.admin(request, async () => {
    const { id } = await context.params;
    const actor = (await getCurrentUser(request))!;
    const payload = await validateBody<{ status: import("@prisma/client").Status }>(
      request,
      PublishSchema
    );
    const result = await quoteService.publish(id, payload.status, actor?.id ?? null, { request });
    return NextResponse.json(ApiResponse.success(result, "Publish status updated"), {
      status: 200,
    });
  });
}
