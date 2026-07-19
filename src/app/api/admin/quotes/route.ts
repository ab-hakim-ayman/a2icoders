import { NextRequest, NextResponse } from "next/server";
import { ApiServer, validateBody, validateQuery } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { getCurrentUser } from "@/core/server/security/auth";
import {
  QuoteSchema,
  QuoteQuerySchema,
  type QuoteSchemaType,
  type QuoteQuerySchemaType,
} from "@/features/quote";
import { quoteService } from "@/features/quote/server";

export async function GET(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const query = validateQuery<QuoteQuerySchemaType>(new URL(request.url), QuoteQuerySchema);
    const result = await quoteService.getAll(query);
    return NextResponse.json(
      ApiResponse.paginated(result.data, result.meta, "Leadership quotes loaded"),
      { status: 200 }
    );
  });
}

export async function POST(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const actor = (await getCurrentUser(request))!;

    const payload = await validateBody<QuoteSchemaType>(request, QuoteSchema);
    const result = await quoteService.create(payload, actor.id, {
      request,
    });
    return NextResponse.json(ApiResponse.created(result, "Leadership quote created"), {
      status: 201,
    });
  });
}
