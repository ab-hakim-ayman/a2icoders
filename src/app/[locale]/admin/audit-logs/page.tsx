"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  useAuditLogs,
  useDeleteAuditLog,
  useAuditStore,
  auditLogTableColumns,
} from "@/features/audit";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { ShieldAlert, RotateCcw } from "lucide-react";
import { useRouter } from "@/shared/i18n";
import { useLocale } from "next-intl";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AdminAuditLogsPage() {
  const router = useRouter();
  const locale = useLocale();

  const {
    page,
    limit,
    sort,
    actorId,
    action,
    entityType,
    entityId,
    from,
    to,
    setPage,
    setLimit,
    setSort,
    setActorId,
    setAction,
    setEntityType,
    setEntityId,
    setFrom,
    setTo,
    resetFilters,
  } = useAuditStore();

  const query = useAuditLogs({
    page,
    limit,
    sort,
    actorId: actorId || undefined,
    action: action === "all" ? undefined : action,
    entityType: entityType || undefined,
    entityId: entityId || undefined,
    from: from || undefined,
    to: to || undefined,
  });

  const deleteAuditLog = useDeleteAuditLog();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this security log entry.")) {
      await deleteAuditLog.mutateAsync(item.id);
    }
  };

  if (query.isLoading) {
    return <StateScreen state="loading" title="Loading platform security logs" compact />;
  }
  if (query.error) {
    return <StateScreen state="error" title="Unable to load system audit logs" compact />;
  }

  const logs = query.data?.data?.data || [];
  const pagination = query.data?.data?.pagination;

  return (
    <div className="ui-reveal-up box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageBanner
        icon={ShieldAlert}
        title={<I18n>Security Audit Logs</I18n>}
        description={
          <I18n>
            Track real-time infrastructure alterations, authentication telemetry, and account
            mutation logs.
          </I18n>
        }
        actions={
          <Button
            variant="outline"
            onClick={resetFilters}
            className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-4 shadow-sm"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            <I18n>Reset Workspace</I18n>
          </Button>
        }
      />

      <div className="bg-card/50 border-border flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 shadow-xs">
        <div className="grid flex-1 grid-cols-1 items-center gap-3 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
          <div className="w-full">
            <input
              value={actorId}
              onChange={(e) => setActorId(e.target.value)}
              placeholder="Actor ID"
              className="border-border bg-background/50 text-foreground placeholder:text-muted-foreground/70 hover:border-border focus:border-primary focus:ring-primary/45 block h-10 w-full rounded-xl border px-3 text-xs shadow-xs transition-all focus:ring-1 focus:outline-hidden"
            />
          </div>

          <div className="relative flex w-full items-center">
            <Select
              value={action || "all"}
              onValueChange={(val) => setAction((val === "all" ? "" : val) as any)}
            >
              <SelectTrigger className="border-border bg-background/50 h-10 rounded-xl px-3 text-xs shadow-xs">
                <SelectValue placeholder="All Actions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                {[
                  "CREATE",
                  "UPDATE",
                  "DELETE",
                  "PUBLISH",
                  "UNPUBLISH",
                  "ARCHIVE",
                  "RESTORE",
                  "FEATURE",
                  "UNFEATURE",
                  "LOGIN",
                  "LOGOUT",
                  "ROLE_CHANGE",
                  "STATUS_CHANGE",
                  "PASSWORD_CHANGE",
                  "INVITE",
                  "ACCEPT_INVITE",
                  "RESET_PASSWORD",
                ].map((act) => (
                  <SelectItem key={act} value={act}>
                    {act}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full">
            <input
              value={entityType}
              onChange={(e) => setEntityType(e.target.value)}
              placeholder="Entity Type"
              className="border-border bg-background/50 text-foreground placeholder:text-muted-foreground/70 hover:border-border focus:border-primary focus:ring-primary/45 block h-10 w-full rounded-xl border px-3 text-xs shadow-xs transition-all focus:ring-1 focus:outline-hidden"
            />
          </div>

          <div className="w-full">
            <input
              value={entityId}
              onChange={(e) => setEntityId(e.target.value)}
              placeholder="Entity ID"
              className="border-border bg-background/50 text-foreground placeholder:text-muted-foreground/70 hover:border-border focus:border-primary focus:ring-primary/45 block h-10 w-full rounded-xl border px-3 text-xs shadow-xs transition-all focus:ring-1 focus:outline-hidden"
            />
          </div>

          <div className="w-full">
            <input
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              type="date"
              className="border-border bg-background/50 text-foreground hover:border-border focus:border-primary focus:ring-primary/45 block h-10 w-full rounded-xl border px-3 text-xs shadow-xs transition-all focus:ring-1 focus:outline-hidden"
            />
          </div>

          <div className="w-full">
            <input
              value={to}
              onChange={(e) => setTo(e.target.value)}
              type="date"
              className="border-border bg-background/50 text-foreground hover:border-border focus:border-primary focus:ring-primary/45 block h-10 w-full rounded-xl border px-3 text-xs shadow-xs transition-all focus:ring-1 focus:outline-hidden"
            />
          </div>

          <div className="grid w-full grid-cols-2 gap-2 sm:col-span-2 md:col-span-1">
            <Select
              value={sort}
              onValueChange={(val) => setSort(val as "createdAt_desc" | "createdAt_asc")}
            >
              <SelectTrigger className="border-border bg-background/50 h-10 rounded-xl px-3 text-xs shadow-xs">
                <SelectValue placeholder="Newest" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="createdAt_desc">Newest</SelectItem>
                <SelectItem value="createdAt_asc">Oldest</SelectItem>
              </SelectContent>
            </Select>

            <Select value={String(limit)} onValueChange={(val) => setLimit(Number(val))}>
              <SelectTrigger className="border-border bg-background/50 h-10 rounded-xl px-3 text-xs shadow-xs">
                <SelectValue placeholder="10" />
              </SelectTrigger>
              <SelectContent>
                {[10, 20, 30, 50].map((v) => (
                  <SelectItem key={v} value={String(v)}>
                    {v}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <DataTableEngine
        columns={auditLogTableColumns}
        data={logs}
        searchKey="action"
        searchPlaceholder="Search by action..."
        isLoading={query.isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/admin/audit-logs/${item.id}`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
