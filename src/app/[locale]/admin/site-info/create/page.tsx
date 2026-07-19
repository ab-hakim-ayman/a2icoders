"use client";

import { Button } from "@/components/ui/button";
import { useCreateSiteInfo } from "@/features/site-info";
import { SiteInfoForm } from "@/features/site-info";
import { ArrowLeft, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateSiteInfoPage() {
  const router = useRouter();
  const locale = useLocale();
  const createSiteInfo = useCreateSiteInfo();

  const handleSubmit = async (data: any) => {
    await createSiteInfo.mutateAsync(data);
    router.push(`/${locale}/admin/site-info`);
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Globe}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create Site Info</I18n>
          </>
        }
        description={
          <>
            <I18n>Set up site branding, contact information, and SEO metadata.</I18n>
          </>
        }
        actions={<></>}
      />
      <div className="ui-admin-section ui-card-hover">
        <SiteInfoForm onSubmit={handleSubmit} isSubmitting={createSiteInfo.isPending} />
      </div>
    </div>
  );
}
