import I18n from "@/shared/components/I18n";
import { NextRequest } from "next/server";
import { ApiServer } from "@/core/server/http/handler";
import { ApiResponse } from "@/core/server/http/response";
import { careerService } from "@/features/career/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug_or_id: string }> }
) {
  const { slug_or_id } = await params;
  return ApiServer.cachedPublic(_request, `careers:${slug_or_id}`, async () => {
    let career = null;

    try {
      if (slug_or_id.length === 25 && slug_or_id.startsWith("c")) {
        career = await careerService.getById(slug_or_id);
      } else {
        career = await careerService.getBySlug(slug_or_id);
      }
    } catch {
      career = await careerService.getBySlug(slug_or_id);
    }

    return ApiResponse.success(career, "Career retrieved");
  });
}
