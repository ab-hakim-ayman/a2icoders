"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useClients, useDeleteClient } from "@/features/client";
import { createClientColumns } from "@/features/client";
import { StateScreen } from "@/shared/components/StateScreen";
import { Pagination } from "@/shared/components";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { ImageIcon, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminClientsPage() {
  const router = useRouter();
  const locale = useLocale();
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [searchValue, setSearchValue] = useState("");

  const { data, isLoading, error } = useClients({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
  });

  const deleteClient = useDeleteClient();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this client.")) {
      await deleteClient.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading clients" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load clients" compact />;
  }

  const clients = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createClientColumns({
    locale,
    onView: (id) => router.push(`/${locale}/admin/clients/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/clients/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={ImageIcon}
        title={
          <>
            <I18n>Clients</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage client logos, website links, and display order.</I18n>
          </>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/clients/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-48">
            <Select
              value={statusFilter || "ALL"}
              onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value ?? ""))}
              options={[
                { label: "All Status", value: "ALL" },
                { label: "Published", value: "PUBLISHED" },
                { label: "Draft", value: "DRAFT" },
                { label: "Archived", value: "ARCHIVED" },
              ]}
              placeholder="All Status"
            />
          </div>
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={clients}
        searchKey="title"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="classic"
          size="sm"
        />
      )}
    </div>
  );
}
