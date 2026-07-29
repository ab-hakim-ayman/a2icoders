"use client";

import { useContacts, useDeleteContact, useUpdateContact } from "@/features/contact";
import { contactTableColumns } from "@/features/contact";
import { StateScreen } from "@/shared/components";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { useRouter } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { MessageSquare } from "lucide-react";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminContactsPage() {
  const { data, isLoading, error } = useContacts({ page: 1, limit: 50, sort: "createdAt_desc" });
  const deleteMutation = useDeleteContact();
  const updateMutation = useUpdateContact();
  const router = useRouter();

  if (isLoading) return <StateScreen state="loading" title="Loading contacts..." />;
  if (error) return <StateScreen state="error" title="Error loading contacts" />;

  const contacts = data?.data?.data || [];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={MessageSquare}
        title={<I18n>Contacts</I18n>}
        description={<I18n>Manage incoming inquiries and communications.</I18n>}
      />

      <DataTableEngine
        columns={contactTableColumns}
        data={contacts}
        searchKey="email"
        searchPlaceholder="Search by email..."
        onView={(item) => router.push(`/admin/contacts/${item.id}`)}
        onEdit={(item) =>
          updateMutation.mutateAsync({
            id: item.id,
            data: { status: item.status === "NEW" ? "READ" : "NEW" },
          })
        }
        onDelete={(item) => {
          if (confirm("Are you sure you want to permanently delete this contact?")) {
            deleteMutation.mutateAsync(item.id);
          }
        }}
      />
    </div>
  );
}
