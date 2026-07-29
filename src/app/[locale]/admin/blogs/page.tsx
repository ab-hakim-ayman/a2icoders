"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import Link from "next/link";
import { Newspaper, Plus, Trash2 } from "lucide-react";

import { useBlogs, useDeleteBlog, useBlogStore } from "@/features/blog";
import { blogTableColumns } from "@/features/blog/components/BlogTableColumns";
import { StateScreen } from "@/shared/components/StateScreen";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";

export default function AdminBlogsPage() {
  const router = useRouter();
  const locale = useLocale();

  // Zustand Store Filters & Pagination
  const page = useBlogStore((state) => state.page);
  const statusFilter = useBlogStore((state) => state.statusFilter);
  const setPage = useBlogStore((state) => state.setPage);
  const setStatusFilter = useBlogStore((state) => state.setStatusFilter);

  // 🟢 লোকাল স্টেট হিসেবে ফিচার্ড ফিল্টার হ্যান্ডেল করা
  const [featuredFilter, setFeaturedFilter] = useState<string>("");

  const { data, isLoading, error } = useBlogs({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
    isFeatured: featuredFilter ? featuredFilter === "true" : undefined,
  });

  const deleteBlog = useDeleteBlog();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this blog.")) {
      await deleteBlog.mutateAsync(id);
    }
  };

  if (error) {
    return <StateScreen state="error" title="Unable to load blog posts" compact />;
  }

  const blogs = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  // Filter Configuration with proper values
  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Draft", value: "DRAFT" },
        { label: "Published", value: "PUBLISHED" },
        { label: "Archived", value: "ARCHIVED" },
      ],
    },
    {
      key: "isFeatured",
      placeholder: "Featured",
      options: [
        { label: "Featured", value: "true" },
        { label: "Not Featured", value: "false" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      {/* Vercel-Style Page Header */}
      <AdminPageBanner
        icon={Newspaper}
        title={<I18n>Blog Posts</I18n>}
        description={
          <I18n>
            Manage writing pipeline, publishing state, and archive status with a consistent
            workflow.
          </I18n>
        }
        actions={
          <Link href={`/${locale}/admin/blogs/create`}>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md">
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </Link>
        }
      />

      {/* Enterprise Data Table Engine */}
      <DataTableEngine
        data={blogs}
        columns={blogTableColumns}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(blog) => router.push(`/${locale}/admin/blogs/${blog.id}`)}
        onEdit={(blog) => router.push(`/${locale}/admin/blogs/${blog.id}/edit`)}
        onDelete={(blog) => handleDelete(blog.id)}
        bulkActions={[
          {
            label: "Delete Selected",
            variant: "destructive",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            onClick: async (selectedBlogs) => {
              if (confirm(`Delete ${selectedBlogs.length} selected blogs?`)) {
                await Promise.all(selectedBlogs.map((b) => deleteBlog.mutateAsync(b.id)));
              }
            },
          },
        ]}
      />
    </div>
  );
}