"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useAuditLogs, useDeleteAuditLog, useAuditStore } from "@/features/audit";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Filter, ShieldAlert, RotateCcw } from "lucide-react";
import { useRouter, Link } from "@/shared/i18n";
import { useLocale } from "next-intl";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { enumLabel } from "@/shared/utils/enum-label";
import { cn } from "@/lib/utils";
import type { ColumnDef } from "@tanstack/react-table";
import type { AuditLogRecord } from "@/features/audit/types/audit.types"; // আপনার সঠিক টাইপ ফাইল পাথ অনুযায়ী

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

  const [searchValue, setSearchValue] = useState("");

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

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this security log entry.")) {
      await deleteAuditLog.mutateAsync(id);
    }
  };

  // 🎯 ইনলাইন কলাম প্রটেকশন: এক্সটার্নাল ইম্পোর্ট ট্রাবল এড়াতে কলাম লজিক সরাসরি মেমোরাইজ করা হলো
  const columns = useMemo<ColumnDef<AuditLogRecord>[]>(
    () => [
      {
        accessorKey: "action",
        header: "Action",
        cell: ({ row }) => {
          const act = row.original.action;
          const isCreate =
            act.includes("CREATE") || act.includes("LOGIN") || act.includes("INVITE");
          const isDelete = act.includes("DELETE") || act.includes("LOGOUT");
          const isUpdate = act.includes("UPDATE") || act.includes("CHANGE");

          return (
            <Badge
              variant="outline"
              className={cn(
                "rounded-md border px-2 py-0.5 font-mono text-xs font-bold uppercase",
                isCreate && "border-emerald-500/20 bg-emerald-500/10 text-emerald-500",
                isDelete && "bg-destructive/10 text-destructive border-destructive/20",
                isUpdate && "border-blue-500/20 bg-blue-500/10 text-blue-500"
              )}
            >
              {enumLabel(act)}
            </Badge>
          );
        },
      },
      {
        id: "user",
        header: "Actor / User",
        cell: ({ row }) => {
          const user = row.original.user;
          return user ? (
            <Link
              href={`/admin/users/${user.id}`}
              className="text-primary text-sm font-medium underline-offset-2 hover:underline"
            >
              {user.name || user.email}
            </Link>
          ) : (
            <span className="text-muted-foreground/50 text-xs italic">System / Anonymous</span>
          );
        },
      },
      {
        id: "targetEntity",
        header: "Target Entity",
        cell: ({ row }) => {
          const { entityType, entityId } = row.original;
          if (!entityType) return <span className="text-muted-foreground/40">—</span>;
          return (
            <div className="flex min-w-0 flex-col">
              <span className="text-foreground text-xs font-semibold tracking-wider uppercase">
                {enumLabel(entityType)}
              </span>
              {entityId && (
                <span
                  className="text-muted-foreground max-w-[140px] truncate font-mono text-xs"
                  title={entityId}
                >
                  ID: {entityId}
                </span>
              )}
            </div>
          );
        },
      },
      {
        accessorKey: "ipAddress",
        header: "IP Address",
        cell: ({ row }) => (
          <span className="text-muted-foreground font-mono text-xs">
            {row.original.ipAddress || "—"}
          </span>
        ),
      },
      {
        accessorKey: "userAgent",
        header: "User Agent",
        cell: ({ row }) => (
          <span
            className="text-muted-foreground block max-w-[180px] truncate text-xs"
            title={row.original.userAgent || ""}
          >
            {row.original.userAgent || "—"}
          </span>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Timestamp",
        cell: ({ row }) => (
          <span className="text-muted-foreground text-sm font-medium">
            <FormattedDate date={row.original.createdAt} />
          </span>
        ),
      },
      {
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        cell: ({ row }) => (
          <div className="text-right">
            <RowActionDispatcher
              row={row.original}
              onView={() => router.push(`/admin/audit-logs/${row.original.id}`)}
              onEdit={() => { }}
              onDelete={() => handleDelete(row.original.id)}
            />
          </div>
        ),
      },
    ],
    [router]
  );

  if (query.isLoading) {
    return <StateScreen state="loading" title="Loading platform security logs" compact />;
  }
  if (query.error) {
    return <StateScreen state="error" title="Unable to load system audit logs" compact />;
  }

  const logs = query.data?.data?.data || [];
  const pagination = query.data?.data?.pagination;

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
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
            <Filter className="text-muted-foreground/60 pointer-events-none absolute left-3 z-10 h-3.5 w-3.5" />
            <Select
              value={action || "all"}
              onValueChange={(val) => setAction((val === "all" ? "" : val) as any)}
              options={[
                { label: "All Actions", value: "all" },
                ...["CREATE", "UPDATE", "DELETE", "PUBLISH", "UNPUBLISH", "ARCHIVE", "RESTORE", "FEATURE", "UNFEATURE", "LOGIN", "LOGOUT", "ROLE_CHANGE", "STATUS_CHANGE", "PASSWORD_CHANGE", "INVITE", "ACCEPT_INVITE", "RESET_PASSWORD"].map((act) => ({
                  label: act,
                  value: act,
                })),
              ]}
              placeholder="All Actions"
            />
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
              options={[
                { label: "Newest", value: "createdAt_desc" },
                { label: "Oldest", value: "createdAt_asc" },
              ]}
            />

            <Select value={String(limit)} onValueChange={(val) => setLimit(Number(val))} options={[10, 20, 30, 50].map((v) => ({ label: String(v), value: String(v) }))} />
          </div>
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by action..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={logs}
        searchKey="action"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <div className="pt-2">
          <Pagination
            currentPage={page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
            variant="gradient-glow"
            size="sm"
          />
        </div>
      )}
    </div>
  );
}
