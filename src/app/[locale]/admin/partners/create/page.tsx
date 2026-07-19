"use client";

import { Button } from "@/components/ui/button";
import { useCreatePartner } from "@/features/partner";
import { PartnerForm } from "@/features/partner";
import { ArrowLeft, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreatePartnerPage() {
  const router = useRouter();
  const locale = useLocale();
  const createPartner = useCreatePartner();

  const handleSubmit = async (data: any) => {
    await createPartner.mutateAsync(data);
    router.push(`/${locale}/admin/partners`);
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Globe}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create Partner</I18n>
          </>
        }
        description={
          <>
            <I18n>Add a partner or ecosystem relationship to the admin catalog.</I18n>
          </>
        }
        actions={<></>}
      />

      <div className="ui-admin-section ui-card-hover">
        <PartnerForm onSubmit={handleSubmit} isSubmitting={createPartner.isPending} />
      </div>
    </div>
  );
}
