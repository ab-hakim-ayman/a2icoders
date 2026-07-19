"use client";

import { Button } from "@/components/ui/button";
import { useSiteInfo, useUpdateSiteInfo } from "@/features/site-info";
import { SiteInfoForm } from "@/features/site-info";
import { StateScreen } from "@/shared/components/StateScreen";
import { ArrowLeft, PencilLine } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditSiteInfoPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();

  const { data, isLoading } = useSiteInfo(id);
  const updateSiteInfo = useUpdateSiteInfo();

  const handleSubmit = async (formData: any) => {
    await updateSiteInfo.mutateAsync({ id, data: formData });
    router.push(`/${locale}/admin/site-info`);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading site info editor..." compact />;
  }

  if (!data?.data) {
    return <StateScreen state="notFound" title="Site info record not found" compact />;
  }

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit Site Info</I18n>
          </>
        }
        description={
          <>
            <I18n>Update site branding, contact details, and SEO settings.</I18n>
          </>
        }
        actions={<></>}
      />
      <div className="ui-admin-section ui-card-hover">
        <SiteInfoForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updateSiteInfo.isPending}
        />
      </div>
    </div>
  );
}
