import { NextRequest, NextResponse } from "next/server";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { ApiResponse } from "@/core/server/http/response";
import { QuoteSchema, type QuoteSchemaType } from "@/features/quote";
import { quoteService } from "@/features/quote/server";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  return ApiServer.admin(request, async () => {
    const { id } = await context.params;
    const result = await quoteService.getById(id);
    return NextResponse.json(ApiResponse.success(result, "Leadership quote loaded"), {
      status: 200,
    });
  });
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return ApiServer.admin(request, async () => {
    const { id } = await context.params;
    const actor = (await getCurrentUser(request))!;
    const payload = await validateBody<QuoteSchemaType>(request, QuoteSchema);
    const result = await quoteService.update(id, payload, actor?.id ?? null, { request });
    return NextResponse.json(ApiResponse.success(result, "Leadership quote updated"), {
      status: 200,
    });
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  return ApiServer.admin(request, async () => {
    const { id } = await context.params;
    const actor = (await getCurrentUser(request))!;
    const result = await quoteService.delete(id, {
      request,
      actorId: actor?.id ?? null,
      actor: actor ? { id: actor.id } : null,
    });
    return NextResponse.json(ApiResponse.success(result, "Leadership quote deleted"), {
      status: 200,
    });
  });
}
