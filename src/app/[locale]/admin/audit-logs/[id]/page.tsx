"use client";

import { useParams } from "next/navigation";
import { useAuditLog } from "@/features/audit";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { ShieldAlert, ArrowLeft, Terminal, Activity, SearchCheck } from "lucide-react";
import { Link } from "@/shared/i18n";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { enumLabel } from "@/shared/utils/enum-label";
import { cn } from "@/lib/utils";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

function prettyJson(value: any, fallback: string) {
  if (!value) return fallback;
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return fallback;
  }
}

export default function ViewAuditLogPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useAuditLog(id);

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading audit log" compact />;
  if (error) return <StateScreen state="error" title="Failed to load audit log" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Audit log not found" compact />;

  const auditLog = data.data;

  const action = auditLog.action || "";
  const isCreate =
    action.includes("CREATE") || action.includes("LOGIN") || action.includes("INVITE");
  const isDelete = action.includes("DELETE") || action.includes("LOGOUT");
  const isUpdate = action.includes("UPDATE") || action.includes("CHANGE");

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={ShieldAlert}
        eyebrow={<I18n>Security Telemetry</I18n>}
        title={<I18n>Audit Log Details</I18n>}
        description={`Log Entry ID: ${auditLog.id}`}
        actions={
          <Link
            href="/admin/audit-logs"
            className={buttonVariants({
              variant: "outline",
              className:
                "border-border bg-surface-elevated text-foreground ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-4 shadow-sm",
            })}
          >
            <ArrowLeft className="h-4 w-4" />
            <I18n>Back</I18n>
          </Link>
        }
        badges={
          <>
            <Badge
              variant="outline"
              className={cn(
                "rounded-full border px-3 py-0.5 font-mono text-xs font-bold uppercase",
                isCreate && "border-emerald-500/20 bg-emerald-500/10 text-emerald-500",
                isDelete && "bg-destructive/10 text-destructive border-destructive/20",
                isUpdate && "border-blue-500/20 bg-blue-500/10 text-blue-500"
              )}
            >
              {enumLabel(auditLog.action)}
            </Badge>
            {auditLog.ipAddress && (
              <span className="text-muted-foreground bg-muted/50 border-border rounded-full border px-3 py-0.5 font-mono text-xs font-medium">
                {auditLog.ipAddress}
              </span>
            )}
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          <RecordMetadataCard
            title="Log Specifications"
            cols={2}
            items={[
              { label: "ID", value: auditLog.id },
              { label: "Action", value: enumLabel(auditLog.action) },
              {
                label: "Entity Type",
                value: auditLog.entityType ? enumLabel(auditLog.entityType) : "N/A",
              },
              { label: "Entity ID", value: auditLog.entityId || "N/A" },
              { label: "Actor ID", value: auditLog.actorId || "N/A" },
              { label: "IP Address", value: auditLog.ipAddress || "N/A" },
              { label: "Timestamp", value: formatDate(auditLog.createdAt) },
              {
                label: "Actor",
                value:
                  (auditLog as any).actor?.name ||
                  (auditLog as any).actor?.email ||
                  "System / Anon",
              },
            ]}
          />

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-6">
              <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <SearchCheck className="text-primary/70 h-4 w-4" />
                <I18n>Client Metadata</I18n>
              </div>
              <div className="border-border bg-background/30 min-w-0 space-y-1 rounded-xl border p-4">
                <p className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
                  <I18n>User Agent</I18n>
                </p>
                <p className="text-foreground/90 bg-muted/20 border-border rounded-lg border p-4 font-mono text-xs leading-relaxed break-all">
                  {auditLog.userAgent || "—"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="w-full space-y-6">
          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-3 p-6">
              <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-xs font-bold tracking-wider uppercase">
                <Terminal className="h-3.5 w-3.5 text-amber-500/70" />
                <I18n>Old Values</I18n>
              </div>
              <pre className="bg-background/80 border-border text-foreground/90 mt-2 max-h-64 overflow-auto rounded-xl border p-4 font-mono text-xs leading-relaxed shadow-inner">
                {prettyJson(auditLog.oldValues, "No previous data available.")}
              </pre>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-3 p-6">
              <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-xs font-bold tracking-wider uppercase">
                <Activity className="h-3.5 w-3.5 text-emerald-500/70" />
                <I18n>New Values</I18n>
              </div>
              <pre className="bg-background/80 border-border text-foreground/90 mt-2 max-h-64 overflow-auto rounded-xl border p-4 font-mono text-xs leading-relaxed shadow-inner">
                {prettyJson(auditLog.newValues, "No new data recorded.")}
              </pre>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
