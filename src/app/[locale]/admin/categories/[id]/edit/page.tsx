"use client";

import { useCategory, useUpdateCategory } from "@/features/category";
import { CategoryForm } from "@/features/category";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link, useRouter } from "@/shared/i18n";
import { FolderTree, PencilLine } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
export default function EditCategoryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading } = useCategory(id);
  const updateCategory = useUpdateCategory();

  const handleSubmit = async (formData: any) => {
    await updateCategory.mutateAsync({ id, data: formData });
    router.push("/admin/categories");
  };

  if (isLoading) return <StateScreen state="loading" title="Loading category editor" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Category not found" compact />;

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit Category</I18n>
          </>
        }
        description={
          <>
            <I18n>
              Adjust taxonomy details while staying inside the aligned admin editor shell.
            </I18n>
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
        <I18n>Editing keeps the admin experience visually steady across every CRUD surface.</I18n>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <CategoryForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updateCategory.isPending}
        />
      </div>
    </div>
  );
}
