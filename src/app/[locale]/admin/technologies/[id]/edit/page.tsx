"use client";

import { Button } from "@/components/ui/button";
import { useTechnology, useUpdateTechnology } from "@/features/technology";
import { TechnologyForm } from "@/features/technology";
import { StateScreen } from "@/shared/components/StateScreen";
import { ArrowLeft, Cpu, PencilLine } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditTechnologyPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();

  const { data, isLoading } = useTechnology(id);
  const updateTechnology = useUpdateTechnology();

  const handleSubmit = async (formData: any) => {
    await updateTechnology.mutateAsync({ id, data: formData });
    router.push(`/${locale}/admin/technologies`);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading technology editor..." compact />;
  }

  if (!data?.data) {
    return <StateScreen state="notFound" title="Technology not found" compact />;
  }

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit Technology</I18n>
          </>
        }
        description={
          <>
            <I18n>Refine stack metadata while staying inside the same aligned admin editor.</I18n>
          </>
        }
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/technologies`)}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <Cpu className="text-primary/80 h-4 w-4 shrink-0" />
        <span>
          <I18n>
            Editing remains consistent with the shared admin form rhythm and theme surfaces.
          </I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <TechnologyForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updateTechnology.isPending}
        />
      </div>
    </div>
  );
}
