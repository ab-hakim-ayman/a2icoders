"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { ArrowLeft, Globe } from "lucide-react";

import { useCreateSiteInfo, SiteInfoForm } from "@/features/site-info";
import { Button } from "@/components/ui/button";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import I18n from "@/shared/components/I18n";

export default function CreateSiteInfoPage() {
  const router = useRouter();
  const locale = useLocale();
  const createSiteInfo = useCreateSiteInfo();

  const handleSubmit = async (data: any) => {
    await createSiteInfo.mutateAsync(data);
    router.push(`/${locale}/admin/site-info`);
  };

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Globe}
        eyebrow={<I18n>Create Record</I18n>}
        title={<I18n>Create Site Info</I18n>}
        description={<I18n>Set up site branding, contact information, and SEO metadata.</I18n>}
        actions={
          <Link href={`/${locale}/admin/site-info`}>
            <Button
              variant="outline"
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </Link>
        }
      />
      <SiteInfoForm onSubmit={handleSubmit} isSubmitting={createSiteInfo.isPending} />
    </div>
  );
}
