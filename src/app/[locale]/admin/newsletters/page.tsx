"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDeleteNewsletter, useNewsletters, useUpdateNewsletter } from "@/features/newsletter";
import { createNewsletterColumns } from "@/features/newsletter";
import { useNewsletterStore } from "@/features/newsletter";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Filter, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminNewslettersPage() {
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
    if (confirm("Are you sure?")) {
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
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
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
        actions={
          <>
            <div className="relative flex w-full items-center sm:w-48">
              <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
              <Select
                value={filter}
                onValueChange={(value) => setFilter(value as "all" | "active" | "inactive")}
              >
                <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl pl-10 shadow-xs transition-all focus:ring-1">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                  <SelectItem value="all" className="cursor-pointer rounded-lg">
                    <I18n>All</I18n>
                  </SelectItem>
                  <SelectItem value="active" className="cursor-pointer rounded-lg">
                    <I18n>Active</I18n>
                  </SelectItem>
                  <SelectItem value="inactive" className="cursor-pointer rounded-lg">
                    <I18n>Unsubscribed</I18n>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        }
      />

      <UniversalDataTable columns={columns} data={subscribers} searchKey="email" />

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
