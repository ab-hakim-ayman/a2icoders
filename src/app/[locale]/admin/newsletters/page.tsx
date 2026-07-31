"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Mail, Trash2 } from "lucide-react";

import {
  useDeleteNewsletter,
  useNewsletters,
  useUpdateNewsletter,
  useNewsletterStore,
  newsletterTableColumns,
} from "@/features/newsletter";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminNewslettersPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useNewsletterStore((state) => state.page);
  const setPage = useNewsletterStore((state) => state.setPage);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  const statusFilter = filterValues["status"] === "All" ? undefined : (filterValues["status"] as any);

  const { data, isLoading, error } = useNewsletters({
    page,
    limit: 10,
    search: searchQuery.trim() !== "" ? searchQuery : undefined,
    status: statusFilter,
  });

  const updateNewsletter = useUpdateNewsletter();
  const deleteNewsletter = useDeleteNewsletter();

  const handleToggleActive = async (id: string, status: string) => {
    await updateNewsletter.mutateAsync({ id, data: { status: status as any } });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Permanently delete this subscriber?")) {
      await deleteNewsletter.mutateAsync(id);
    }
  };

  if (error) {
    return <StateScreen state="error" title="Unable to load newsletters" compact />;
  }

  const subscribers = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Subscribed", value: "SUBSCRIBED" },
        { label: "Unsubscribed", value: "UNSUBSCRIBED" },
        { label: "Archived", value: "ARCHIVED" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Mail}
        title={<I18n>Newsletters</I18n>}
        description={<I18n>Manage email subscribers and mailing preferences.</I18n>}
        actions={<></>}
      />

      <DataTableEngine
        data={subscribers}
        columns={newsletterTableColumns}
        searchKey="email"
        searchPlaceholder="Search by email..."
        searchValue={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setPage(1);
        }}
        filters={filters}
        filterValues={filterValues}
        onFilterChange={(newVals) => {
          setFilterValues(newVals);
          setPage(1);
        }}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/newsletters/${item.id}`)}
        onEdit={(item) =>
          handleToggleActive(item.id, item.status === "SUBSCRIBED" ? "UNSUBSCRIBED" : "SUBSCRIBED")
        }
        onDelete={(item) => handleDelete(item.id)}
        bulkActions={[
          {
            label: "Delete Selected",
            variant: "destructive",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            onClick: async (selected) => {
              if (confirm(`Delete ${selected.length} selected subscribers?`)) {
                await Promise.all(selected.map((item) => deleteNewsletter.mutateAsync(item.id)));
              }
            },
          },
        ]}
      />
    </div>
  );
}
