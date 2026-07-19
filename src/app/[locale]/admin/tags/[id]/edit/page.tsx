"use client";

import { useTag, useUpdateTag } from "@/features/tag";
import { TagForm } from "@/features/tag";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link, useRouter } from "@/shared/i18n";
import { PencilLine, Tags } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditTagPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading } = useTag(id);
  const updateTag = useUpdateTag();

  const handleSubmit = async (formData: any) => {
    await updateTag.mutateAsync({ id, data: formData });
    router.push("/admin/tags");
  };

  if (isLoading) return <StateScreen state="loading" title="Loading tag editor" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Tag not found" compact />;

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit Tag</I18n>
          </>
        }
        description={
          <>
            <I18n>Refine label metadata while staying inside the aligned admin editor shell.</I18n>
          </>
        }
        actions={
          <>
            <Link
              href="/admin/tags"
              className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex h-11 items-center justify-center rounded-xl border px-6 text-sm font-semibold shadow-sm"
            >
              <I18n>Back</I18n>
            </Link>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <Tags className="text-primary h-4 w-4" />
        <I18n>The editing flow stays visually unified with every other CRUD workspace.</I18n>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <TagForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updateTag.isPending}
        />
      </div>
    </div>
  );
}
