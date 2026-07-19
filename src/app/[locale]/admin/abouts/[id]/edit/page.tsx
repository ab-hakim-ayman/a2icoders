"use client";

import { useAbout, useUpdateAbout } from "@/features/about";
import { AboutForm } from "@/features/about";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link, useRouter } from "@/shared/i18n";
import { FileText, PencilLine } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditAboutPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading } = useAbout(id);
  const updateAbout = useUpdateAbout();

  const handleSubmit = async (formData: any) => {
    await updateAbout.mutateAsync({ id, data: formData });
    router.push("/admin/abouts");
  };

  if (isLoading) return <StateScreen state="loading" title="Loading about editor" compact />;

  if (!data?.data) return <StateScreen state="notFound" title="About section not found" compact />;

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit About Section</I18n>
          </>
        }
        description={
          <>
            <I18n>
              Refine the public biography, values, and supporting details without leaving the
              editor.
            </I18n>
          </>
        }
        actions={
          <>
            <Link
              href="/admin/abouts"
              className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 shadow-sm"
            >
              <I18n>Back</I18n>
            </Link>
          </>
        }
      />
      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <FileText className="h-4 w-4 shrink-0" />
        <span>
          <I18n>
            You're editing a structured about entry with the same locale-aware admin flow.
          </I18n>
        </span>
      </div>
      <div className="ui-admin-section ui-card-hover">
        <AboutForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updateAbout.isPending}
        />
      </div>
    </div>
  );
}
