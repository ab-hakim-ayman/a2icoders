"use client";

import { Button } from "@/components/ui/button";
import { useDeleteProject, useProjects } from "@/features/project";
import { projectTableColumns } from "@/features/project";
import { useProjectStore } from "@/features/project";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { FolderKanban, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminProjectsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useProjectStore((state) => state.page);
  const setPage = useProjectStore((state) => state.setPage);

  const { data, isLoading, error } = useProjects({ page, limit: 10 });

  const deleteProject = useDeleteProject();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete the project and its media assets.")) {
      await deleteProject.mutateAsync(item.id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading projects" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load projects" compact />;
  }

  const projects = data?.data?.data || [];
  const pagination = data?.data?.pagination;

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
      <AdminPageBanner
        icon={FolderKanban}
        title={<I18n>Projects</I18n>}
        description={
          <I18n>
            Manage portfolio projects, publishing state, and archive status with a consistent
            workflow.
          </I18n>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/projects/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={projectTableColumns}
        data={projects}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/projects/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/projects/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
