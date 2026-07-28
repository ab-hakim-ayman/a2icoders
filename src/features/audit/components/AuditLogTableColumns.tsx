import { ColumnDef } from "@tanstack/react-table";
// 🎯 প্রজেক্টের লোকালাইজড Link এবং i18n আর্কিটেকচার
import { Link } from "@/shared/i18n";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { enumLabel } from "@/shared/utils/enum-label";
import { cn } from "@/lib/utils";
// 🎯 ওরিজিনাল টাইপ ফাইল থেকে সরাসরি টাইপ ইমপোর্ট করা হলো (কোনো টাইপ ডুপ্লিকেশন বা আম্বিগুয়িটি থাকবে না)
import type { AuditLogRecord } from "../types/audit.types";

interface CreateAuditLogColumnsProps {
    locale: string;
    onView: (id: string) => void;
    onDelete: (id: string) => void;
}

export const createAuditLogColumns = ({
    locale,
    onView,
    onDelete,
}: CreateAuditLogColumnsProps): ColumnDef<AuditLogRecord>[] => [
        {
            accessorKey: "action",
            header: "Action",
            cell: ({ row }) => {
                const action = row.original.action;
                const isCreate = action.includes("CREATE") || action.includes("INVITE") || action.includes("LOGIN");
                const isDelete = action.includes("DELETE") || action.includes("LOGOUT");
                const isUpdate = action.includes("UPDATE") || action.includes("CHANGE");

                return (
                    <Badge
                        variant="outline"
                        className={cn(
                            "rounded-md font-mono text-xs font-bold uppercase px-2 py-0.5 border",
                            isCreate && "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
                            isDelete && "bg-destructive/10 text-destructive border-destructive/20",
                            isUpdate && "bg-blue-500/10 text-blue-500 border-blue-500/20"
                        )}
                    >
                        {enumLabel(action)}
                    </Badge>
                );
            },
        },
        {
            id: "user",
            header: "Actor / User",
            cell: ({ row }) => {
                // 🎯 ফিক্সড: আপনার টাইপ ডেফিনিশন অনুযায়ী row.original.user থেকে ডাটা রিড করা হচ্ছে
                const user = row.original.user;
                return user ? (
                    <Link
                        href={`/admin/users/${user.id}`}
                        className="text-primary font-medium text-sm hover:underline underline-offset-2"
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
                    <div className="flex flex-col min-w-0">
                        <span className="text-foreground font-semibold text-xs uppercase tracking-wider">
                            {enumLabel(entityType)}
                        </span>
                        {entityId && (
                            <span className="text-muted-foreground font-mono text-xs truncate max-w-[140px]" title={entityId}>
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
                        onView={() => onView(row.original.id)}
                        onEdit={() => { }} // 💡 অডিট লগ এডিটেবল নয়, তাই ব্ল্যাংক অ্যাকশন
                        onDelete={() => onDelete(row.original.id)}
                    />
                </div>
            ),
        },
    ];