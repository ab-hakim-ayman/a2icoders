"use client";

import { Button } from "@/components/ui/button";
import { usePartner, useUpdatePartner } from "@/features/partner";
import { PartnerForm } from "@/features/partner";
import { StateScreen } from "@/shared/components/StateScreen";
import { ArrowLeft, PencilLine } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditPartnerPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();

  const { data, isLoading } = usePartner(id);
  const updatePartner = useUpdatePartner();

  const handleSubmit = async (formData: any) => {
    await updatePartner.mutateAsync({ id, data: formData });
    router.push(`/${locale}/admin/partners`);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading partner editor..." compact />;
  }

  if (!data?.data) {
    return <StateScreen state="notFound" title="Partner record not found" compact />;
  }

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit Partner</I18n>
          </>
        }
        description={
          <>
            <I18n>Update the partner relationship details and display state.</I18n>
          </>
        }
        actions={<></>}
      />

      <div className="ui-admin-section ui-card-hover">
        <PartnerForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updatePartner.isPending}
        />
      </div>
    </div>
  );
}
