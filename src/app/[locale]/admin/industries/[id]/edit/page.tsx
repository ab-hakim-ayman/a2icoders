"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { ArrowLeft, PencilLine } from "lucide-react";

import { useIndustry, useUpdateIndustry, IndustryForm } from "@/features/industry";
import { Button } from "@/components/ui/button";
import { StateScreen } from "@/shared/components/StateScreen";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import I18n from "@/shared/components/I18n";

export default function EditIndustryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();

  const { data, isLoading, error } = useIndustry(id);
  const updateIndustry = useUpdateIndustry();

  const handleSubmit = async (formData: any) => {
    await updateIndustry.mutateAsync({ id, data: formData });
    router.push(`/${locale}/admin/industries`);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading industry editor..." compact />;
  }

  if (error || !data?.data) {
    return <StateScreen state="notFound" title="Industry record not found" compact />;
  }

  return (
    <div className="ui-reveal-up space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={<I18n>Edit Industry</I18n>}
        description={<I18n>Update industry sector details and status.</I18n>}
        actions={
          <Link href={`/${locale}/admin/industries`}>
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
      <IndustryForm
        initialData={data.data}
        onSubmit={handleSubmit}
        isSubmitting={updateIndustry.isPending}
      />
    </div>
  );
}
