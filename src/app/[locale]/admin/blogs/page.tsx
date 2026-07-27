"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useBlogs, useDeleteBlog } from "@/features/blog";
import { createBlogColumns } from "@/features/blog";
import { useBlogStore } from "@/features/blog";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Filter, Newspaper, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { TableSearch } from "@/shared/components/tables/TableSearch";

export default function AdminBlogsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useBlogStore((state) => state.page);
  const statusFilter = useBlogStore((state) => state.statusFilter);
  const setPage = useBlogStore((state) => state.setPage);
  const setStatusFilter = useBlogStore((state) => state.setStatusFilter);
  const [featuredFilter, setFeaturedFilter] = useState<string>("");
  const [searchValue, setSearchValue] = useState("");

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

  if (isLoading) {
    return <StateScreen state="loading" title="Loading blog posts" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load blog posts" compact />;
  }

  const blogs = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createBlogColumns({
    locale,
    onView: (id) => router.push(`/${locale}/admin/blogs/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/blogs/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      { }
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
          <Button
            onClick={() => router.push(`/${locale}/admin/blogs/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex w-full items-center sm:w-48">
            <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
            <Select
              value={statusFilter || "all"}
              onValueChange={(value) =>
                setStatusFilter((value === "all" || value === null ? "" : value) as any)
              }
              options={[
                { label: "All Status", value: "all" },
                { label: "Draft", value: "DRAFT" },
                { label: "Published", value: "PUBLISHED" },
                { label: "Archived", value: "ARCHIVED" },
              ]}
              placeholder="All Status"
            />
          </div>
          <Select
            value={featuredFilter}
            onValueChange={(value) => setFeaturedFilter(value ?? "")}
            options={[
              { label: "All Featured", value: "" },
              { label: "Featured", value: "true" },
              { label: "Not Featured", value: "false" },
            ]}
            placeholder="All Featured"
          />
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={blogs}
        searchKey="title"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      { }
      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="gradient-glow"
          size="sm"
        />
      )}
    </div>
  );
}
