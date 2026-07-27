"use client";

import { Select } from "@/shared/components/Select";
import { useDeleteNewsletter, useNewsletters, useUpdateNewsletter } from "@/features/newsletter";
import { createNewsletterColumns } from "@/features/newsletter";
import { useNewsletterStore } from "@/features/newsletter";
import { StateScreen } from "@/shared/components/StateScreen";
import { Pagination } from "@/shared/components";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { useState } from "react";
import { Filter, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminNewslettersPage() {
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();
  const locale = useLocale();
  const page = useNewsletterStore((state) => state.page);
  const filter = useNewsletterStore((state) => state.filter);
  const setPage = useNewsletterStore((state) => state.setPage);
  const setFilter = useNewsletterStore((state) => state.setFilter);

  const { data, isLoading, error } = useNewsletters({
    page,
    limit: 10,
    status: filter === "active" ? "SUBSCRIBED" : filter === "inactive" ? "UNSUBSCRIBED" : undefined,
  });

  const updateNewsletter = useUpdateNewsletter();
  const deleteNewsletter = useDeleteNewsletter();

  const handleToggleActive = async (id: string, status: string) => {
    await updateNewsletter.mutateAsync({ id, data: { status: status as any } });
  };

  const handleArchive = async (id: string) => {
    if (confirm("Permanently delete this subscriber?")) {
      await deleteNewsletter.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading newsletters" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load newsletters" compact />;
  }

  const subscribers = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createNewsletterColumns({
    onView: (id) => router.push(`/${locale}/admin/newsletters/${id}`),
    onToggleActive: handleToggleActive,
    onDelete: handleArchive,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Mail}
        title={
          <>
            <I18n>Newsletters</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage email subscribers and mailing preferences.</I18n>
          </>
        }
        actions={<></>}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex w-full items-center sm:w-48">
            <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
            <Select
              value={filter}
              onValueChange={(value) => setFilter(value as "all" | "active" | "inactive")}
              options={[
                { label: "All", value: "all" },
                { label: "Active", value: "active" },
                { label: "Unsubscribed", value: "inactive" },
              ]}
              placeholder="All"
            />
          </div>
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by email..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={subscribers}
        searchKey="email"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="minimal"
          size="sm"
        />
      )}
    </div>
  );
}
