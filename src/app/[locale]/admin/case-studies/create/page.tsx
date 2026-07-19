"use client";

import { Button } from "@/components/ui/button";
import { useCreateCaseStudy } from "@/features/case-study";
import { CaseStudyForm } from "@/features/case-study";
import { ArrowLeft, Briefcase } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateCaseStudyPage() {
  const router = useRouter();
  const locale = useLocale();
  const createCaseStudy = useCreateCaseStudy();

  const handleSubmit = async (data: any) => {
    await createCaseStudy.mutateAsync(data);
    router.push(`/${locale}/admin/case-studies`);
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Briefcase}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create Case Study</I18n>
          </>
        }
        description={
          <>
            <I18n>Document a client engagement, outcome, and proof of delivery.</I18n>
          </>
        }
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/case-studies`)}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <Briefcase className="text-primary/80 h-4 w-4 shrink-0" />
        <span>
          <I18n>
            Publishing controls and content fields stay aligned for both light and dark modes
            natively.
          </I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <CaseStudyForm onSubmit={handleSubmit} isSubmitting={createCaseStudy.isPending} />
      </div>
    </div>
  );
}
