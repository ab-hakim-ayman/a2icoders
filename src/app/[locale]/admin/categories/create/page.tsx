"use client";

import { useCreateCategory } from "@/features/category";
import { CategoryForm } from "@/features/category";
import { Link, useRouter } from "@/shared/i18n";
import { FolderTree, Plus } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateCategoryPage() {
  const router = useRouter();
  const createCategory = useCreateCategory();

  const handleSubmit = async (data: any) => {
    await createCategory.mutateAsync(data);
    router.push("/admin/categories");
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Plus}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create Category</I18n>
          </>
        }
        description={
          <>
            <I18n>Set up a new taxonomy record with a clean, consistent editing workflow.</I18n>
          </>
        }
        actions={
          <>
            <Link
              href="/admin/categories"
              className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex h-11 items-center justify-center rounded-xl border px-6 text-sm font-semibold shadow-sm"
            >
              <I18n>Back</I18n>
            </Link>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <FolderTree className="text-primary h-4 w-4" />
        <I18n>Category management now follows the same professional admin layout pattern.</I18n>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <CategoryForm onSubmit={handleSubmit} isSubmitting={createCategory.isPending} />
      </div>
    </div>
  );
}
