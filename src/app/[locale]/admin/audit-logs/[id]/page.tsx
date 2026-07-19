"use client";

import { useAuditLog } from "@/features/audit";
import { AuditLogDetail } from "@/features/audit";
import { useCurrentUser } from "@/features/auth";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link } from "@/shared/i18n";
import { MANAGEMENT_ROLES } from "@/shared/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminAuditLogDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const locale = useLocale();
  const { data, isLoading } = useCurrentUser();
  const user = data?.data?.user;
  const isAllowed = !!user && MANAGEMENT_ROLES.some((role) => role === user.role);
  const auditLogQuery = useAuditLog(params.id);

  useEffect(() => {
    if (!isLoading && !isAllowed) {
      router.push("/" + locale + "/admin");
    }
  }, [isAllowed, isLoading, locale, router]);

  if (isLoading) {
    return <StateScreen state="loading" title="Loading..." compact />;
  }

  if (!isAllowed) return null;

  const auditLog = auditLogQuery.data?.data;

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <div>
        <AdminPageHeader
          eyebrow={<I18n>Audit Log</I18n>}
          title={<I18n>Audit Log Details</I18n>}
          actions={
            <Link
              href={"/" + locale + "/admin/audit-logs"}
              className="border-border/70 bg-surface-elevated text-foreground hover:border-border-strong ui-card-hover inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold shadow-sm disabled:pointer-events-none disabled:opacity-50"
            >
              <I18n>Back</I18n>
            </Link>
          }
        />

        <div className="space-y-6 p-3 sm:p-4">
          {auditLogQuery.isLoading ? (
            <StateScreen state="loading" title="Loading..." compact />
          ) : auditLogQuery.error ? (
            <StateScreen state="error" title="Failed to load audit log" compact />
          ) : auditLog ? (
            <AuditLogDetail auditLog={auditLog} />
          ) : (
            <StateScreen state="notFound" title="Audit log not found" compact />
          )}
        </div>
      </div>
    </div>
  );
}
