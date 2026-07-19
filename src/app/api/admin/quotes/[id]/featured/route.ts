import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ApiServer, validateBody } from "@/core/server/http/handler";
import { getCurrentUser } from "@/core/server/security/auth";
import { ApiResponse } from "@/core/server/http/response";
import { quoteService } from "@/features/quote/server";

const FeaturedSchema = z.object({ isFeatured: z.boolean() });

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return ApiServer.admin(request, async () => {
    const { id } = await context.params;
    const actor = (await getCurrentUser(request))!;
    const payload = await validateBody<{ isFeatured: boolean }>(request, FeaturedSchema);
    const result = await quoteService.feature(id, payload.isFeatured, actor?.id ?? null, {
      request,
    });
    return NextResponse.json(ApiResponse.success(result, "Featured status updated"), {
      status: 200,
    });
  });
}
