import { NextRequest } from "next/server";
import { ApiServer, validateQuery } from "@/core/server/http/handler";
import { NewsletterQuerySchema } from "@/features/newsletter";
import { newsletterService } from "@/features/newsletter/server";
import { ApiResponse } from "@/core/server/http/response";
import type { NewsletterQuerySchemaType } from "@/features/newsletter";

export async function GET(request: NextRequest) {
  return ApiServer.admin(request, async () => {
    const query = validateQuery<NewsletterQuerySchemaType>(request.nextUrl, NewsletterQuerySchema);
    const result = await newsletterService.getAll(query);
    return ApiResponse.paginated(
      result.data,
      {
        page: result.meta.page,
        limit: result.meta.limit,
        total: result.meta.total,
        totalPages: result.meta.totalPages,
      },
      "Subscribers retrieved"
    );
  });
}
