"use client";

import { Button } from "@/components/ui/button";
import { useBlog, useUpdateBlog } from "@/features/blog";
import { BlogForm } from "@/features/blog";
import { StateScreen } from "@/shared/components/StateScreen";
import { ArrowLeft, Newspaper, PencilLine } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditBlogPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();

  const { data, isLoading } = useBlog(id);
  const updateBlog = useUpdateBlog();

  const handleSubmit = async (formData: any) => {
    await updateBlog.mutateAsync({ id, data: formData });
    router.push(`/${locale}/admin/blogs`);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading blog editor..." compact />;
  }

  if (!data?.data) {
    return <StateScreen state="notFound" title="Blog record not found" compact />;
  }

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      {}
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit Blog Post</I18n>
          </>
        }
        description={
          <>
            <I18n>
              Refine the article body, metadata, and publishing state in one cohesive editor.
            </I18n>
          </>
        }
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/blogs`)}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
      />

      {}
      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <Newspaper className="text-primary/80 h-4 w-4 shrink-0" />
        <span>
          <I18n>
            Editing uses the same polished workspace pattern as the rest of admin content components
            tree.
          </I18n>
        </span>
      </div>

      {}
      <div className="ui-admin-section ui-card-hover">
        <BlogForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updateBlog.isPending}
        />
      </div>
    </div>
  );
}
