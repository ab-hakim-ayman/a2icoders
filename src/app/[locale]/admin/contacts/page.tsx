"use client";

import { useContacts, useDeleteContact, useUpdateContact } from "@/features/contact";
import { createContactColumns } from "@/features/contact";
import { StateScreen } from "@/shared/components";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { useState } from "react";
import { useRouter } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Mail, MessageSquare } from "lucide-react";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminContactsPage() {
  const [searchValue, setSearchValue] = useState("");
  const { data, isLoading, error } = useContacts({ page: 1, limit: 50, sort: "createdAt_desc" });
  const deleteMutation = useDeleteContact();
  const updateMutation = useUpdateContact();
  const router = useRouter();

  if (isLoading) return <StateScreen state="loading" title="Loading contacts..." />;
  if (error) return <StateScreen state="error" title="Error loading contacts" />;

  const contacts = data?.data?.data || [];

  const columns = createContactColumns({
    onView: (id) => router.push(`/admin/contacts/${id}`),
    onDelete: (id) => {
      if (confirm("Are you sure you want to permanently delete this contact?")) {
        deleteMutation.mutateAsync(id);
      }
    },
    onToggleRead: (id, isRead) =>
      updateMutation.mutateAsync({ id, data: { status: isRead ? "READ" : "NEW" } }),
    onArchive: (id) => {
      if (confirm("Are you sure you want to permanently delete this contact?")) {
        updateMutation.mutateAsync({ id, data: { status: "ARCHIVED" } });
      }
    },
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={MessageSquare}
        title={
          <>
            <I18n>Contacts</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage incoming inquiries and communications.</I18n>
          </>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3"></div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by email..."
        />
      </div>
      <UniversalDataTable
        columns={columns}
        data={contacts}
        searchKey="email"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />
    </div>
  );
}
