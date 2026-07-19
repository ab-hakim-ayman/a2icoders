"use client";

import { useAuditLogs } from "@/features/audit";
import { AuditLogList } from "@/features/audit";
import { useAuditStore } from "@/features/audit";
import { useCurrentUser } from "@/features/auth";
import { Pagination, Select, StateScreen } from "@/shared/components";
import { Link } from "@/shared/i18n";
import { MANAGEMENT_ROLES } from "@/shared/types";
import { LoaderCircle, RefreshCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

function AuditFilters() {
  const {
    limit,
    sort,
    actorId,
    action,
    entityType,
    entityId,
    from,
    to,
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

  return (
    <div className="border-border/70 bg-muted/50 /80 grid gap-3 rounded-none sm:rounded-xl border p-4 xl:grid-cols-7">
      <input
        value={actorId}
        onChange={(event) => setActorId(event.target.value)}
        placeholder="Actor ID"
        className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 block w-full rounded-xl border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 xl:col-span-1"
      />
      <Select
        value={action}
        onValueChange={(value) => setAction(value as never)}
        options={[
          { value: "all", label: "All Actions" },
          ...[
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
          ].map((item) => ({ value: item, label: item })),
        ]}
        className="xl:col-span-1"
        ariaLabel="Filter audit logs by action"
      />
      <input
        value={entityType}
        onChange={(event) => setEntityType(event.target.value)}
        placeholder="Entity Type"
        className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 block w-full rounded-xl border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 xl:col-span-1"
      />
      <input
        value={entityId}
        onChange={(event) => setEntityId(event.target.value)}
        placeholder="Entity ID"
        className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 block w-full rounded-xl border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 xl:col-span-1"
      />
      <input
        value={from}
        onChange={(event) => setFrom(event.target.value)}
        type="date"
        className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 block w-full rounded-xl border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 xl:col-span-1"
      />
      <input
        value={to}
        onChange={(event) => setTo(event.target.value)}
        type="date"
        className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 block w-full rounded-xl border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 xl:col-span-1"
      />
      <Select
        value={sort}
        onValueChange={(value) => setSort(value as "createdAt_desc" | "createdAt_asc")}
        options={[
          { value: "createdAt_desc", label: "Newest First" },
          { value: "createdAt_asc", label: "Oldest First" },
        ]}
        className="xl:col-span-1"
        ariaLabel="Sort audit logs"
      />
      <Select
        value={String(limit)}
        onValueChange={(value) => setLimit(Number(value))}
        options={[10, 20, 30, 50].map((value) => ({
          value: String(value),
          label: String(value),
        }))}
        className="xl:col-span-1"
        ariaLabel="Audit logs per page"
      />
      <div className="flex items-center justify-end gap-2 xl:col-span-1">
        <button
          type="button"
          onClick={resetFilters}
          className="border-border/70 bg-surface-elevated text-foreground hover:border-border-strong ui-card-hover inline-flex items-center gap-2 rounded-none sm:rounded-lg border px-4 py-3 text-sm font-semibold shadow-sm disabled:pointer-events-none disabled:opacity-50"
        >
          <RefreshCcw className="h-4 w-4" />
          <>
            <I18n>Reset Filters</I18n>
          </>
        </button>
      </div>
    </div>
  );
}

export default function AdminAuditLogsPage() {
  const router = useRouter();
  const locale = useLocale();
  const { data, isLoading, error } = useCurrentUser();
  const user = data?.data?.user;
  const isAllowed = !!user && MANAGEMENT_ROLES.some((role) => role === user.role);

  const { page, limit, sort, actorId, action, entityType, entityId, from, to, setPage } =
    useAuditStore();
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

  useEffect(() => {
    if (!isLoading && !isAllowed) {
      router.push("/" + locale + "/admin");
    }
  }, [isAllowed, isLoading, locale, router]);

  if (isLoading) {
    return (
      <div className="ui-admin-page">
        <div className="ui-admin-container">
          <LoaderCircle className="text-primary mx-auto h-12 w-12 animate-spin" />
          <p className="text-muted-foreground mt-4 text-sm font-medium">{"Loading..."}</p>
        </div>
      </div>
    );
  }

  if (!isAllowed) return null;

  const auditLogs = query.data?.data?.data || [];
  const pagination = query.data?.data?.pagination;

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <div>
        <AdminPageHeader
          eyebrow={<I18n>Audit Logs</I18n>}
          title={<I18n>System Logs</I18n>}
          description={<I18n>Monitor platform activity and security events.</I18n>}
          actions={
            <Link
              href={"/" + locale + "/admin"}
              className="border-border/70 bg-surface-elevated text-foreground hover:border-border-strong ui-card-hover inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold shadow-sm disabled:pointer-events-none disabled:opacity-50"
            >
              {"Back to Dashboard"}
            </Link>
          }
        />

        <div className="space-y-6 p-3 sm:p-4">
          <AuditFilters />

          {query.isLoading ? (
            <StateScreen state="loading" title={"Loading..."} compact />
          ) : query.error || error ? (
            <StateScreen state="error" title="Failed to load audit logs" compact />
          ) : (
            <>
              <AuditLogList
                auditLogs={auditLogs}
                onSelect={(id) => router.push("/" + locale + "/admin/audit-logs/" + id)}
              />
              {pagination ? (
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.totalPages}
                  onPageChange={setPage}
                  className="pt-2"
                />
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
