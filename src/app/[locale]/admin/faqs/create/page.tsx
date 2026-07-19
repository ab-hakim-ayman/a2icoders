"use client";

import { Button } from "@/components/ui/button";
import { useCreateFaq } from "@/features/faq";
import { FaqForm } from "@/features/faq";
import { ArrowLeft, HelpCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateFaqPage() {
  const router = useRouter();
  const locale = useLocale();
  const createFaq = useCreateFaq();

  const handleSubmit = async (data: any) => {
    await createFaq.mutateAsync(data);
    router.push(`/${locale}/admin/faqs`);
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={HelpCircle}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create FAQ</I18n>
          </>
        }
        description={
          <>
            <I18n>Add a frequently asked question and its answer.</I18n>
          </>
        }
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/faqs`)}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <HelpCircle className="text-primary/80 h-4 w-4 shrink-0" />
        <span>
          <I18n>
            Publishing controls and content fields stay aligned for both light and dark modes
            natively.
          </I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <FaqForm onSubmit={handleSubmit} isSubmitting={createFaq.isPending} />
      </div>
    </div>
  );
}
