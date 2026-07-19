"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useBlogs, useDeleteBlog } from "@/features/blog";
import { createBlogColumns } from "@/features/blog";
import { useBlogStore } from "@/features/blog";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Filter, Newspaper, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminBlogsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useBlogStore((state) => state.page);
  const statusFilter = useBlogStore((state) => state.statusFilter);
  const setPage = useBlogStore((state) => state.setPage);
  const setStatusFilter = useBlogStore((state) => state.setStatusFilter);

  const { data, isLoading, error } = useBlogs({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
  });

  const deleteBlog = useDeleteBlog();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will archive the blog.")) {
      await deleteBlog.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading blog posts" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load blog posts" compact />;
  }

  const blogs = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createBlogColumns({
    onView: (id) => router.push(`/${locale}/admin/blogs/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/blogs/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      {}
      <AdminPageHeader
        icon={Newspaper}
        title={<I18n>Blog Posts</I18n>}
        description={
          <I18n>
            Manage writing pipeline, publishing state, and archive status with a consistent
            workflow.
          </I18n>
        }
        actions={
          <>
            <div className="relative flex w-full items-center sm:w-48">
              <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
              <Select
                value={statusFilter || "ALL"}
                onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value as any))}
              >
                <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl pl-10 shadow-xs transition-all focus:ring-1">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                  <SelectItem value="ALL" className="cursor-pointer rounded-lg">
                    <I18n>All Status</I18n>
                  </SelectItem>
                  <SelectItem value="DRAFT" className="cursor-pointer rounded-lg">
                    <I18n>Draft</I18n>
                  </SelectItem>
                  <SelectItem value="PUBLISHED" className="cursor-pointer rounded-lg">
                    <I18n>Published</I18n>
                  </SelectItem>
                  <SelectItem value="ARCHIVED" className="cursor-pointer rounded-lg">
                    <I18n>Archived</I18n>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={() => router.push(`/${locale}/admin/blogs/create`)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
            >
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </>
        }
      />

      {}
      <UniversalDataTable columns={columns} data={blogs} searchKey="title" />

      {}
      {pagination && pagination.totalPages > 1 && (
        <div className="border-border/30 flex items-center justify-end border-t pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-9 rounded-xl px-4 text-xs shadow-sm"
          >
            <I18n>Previous</I18n>
          </Button>
          <span className="text-muted-foreground mx-4 text-xs font-medium">
            <I18n>Page</I18n> {page} <I18n>of</I18n> {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page === pagination.totalPages}
            onClick={() => setPage(page + 1)}
            className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-9 rounded-xl px-4 text-xs shadow-sm"
          >
            <I18n>Next</I18n>
          </Button>
        </div>
      )}
    </div>
  );
}
