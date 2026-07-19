"use client";

import { useCreateAbout } from "@/features/about";
import { AboutForm } from "@/features/about";
import { Link, useRouter } from "@/shared/i18n";
import { FileText, Plus } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateAboutPage() {
  const router = useRouter();
  const createAbout = useCreateAbout();

  const handleSubmit = async (data: any) => {
    await createAbout.mutateAsync(data);
    router.push("/admin/abouts");
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Plus}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create About Section</I18n>
          </>
        }
        description={
          <>
            <I18n>Add a polished narrative block for the public about experience.</I18n>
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
            This editor keeps content, values, and contact information in one aligned workflow.
          </I18n>
        </span>
      </div>
      <div className="ui-admin-section ui-card-hover">
        <AboutForm onSubmit={handleSubmit} isSubmitting={createAbout.isPending} />
      </div>
    </div>
  );
}
