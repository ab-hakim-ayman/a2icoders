import { ColumnDef } from "@tanstack/react-table";
// 🛠️ ফিক্সড: ডিফল্ট next/link বদলে প্রজেক্টের লোকালাইজড Link ইমপোর্ট করা হলো
import { Link } from "@/shared/i18n";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { enumLabel } from "@/shared/utils/enum-label";
import { UserRecord } from "../types/user.types";

interface CreateUserColumnsProps {
  locale?: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createUserColumns = ({
  locale, // 🛠️ ফিক্সড: ইন্টারফেস অনুযায়ী locale রিসিভ করা হলো (ভবিষ্যতে পাথে লাগলে কাজে দেবে)
  onEdit,
  onDelete,
  onView,
}: CreateUserColumnsProps): ColumnDef<UserRecord>[] => [
    {
      id: "name",
      header: "Name",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="text-foreground font-medium">
            {row.original.name || row.original.email}
          </span>
          <span className="text-muted-foreground text-xs">{row.original.email}</span>
        </div>
      ),
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ row }) =>
        row.original.phone ? (
          <span className="text-muted-foreground text-sm">{row.original.phone}</span>
        ) : (
          <span className="text-muted-foreground/40">—</span>
        ),
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }) => (
        <span className="text-foreground text-sm font-medium">{enumLabel(row.original.role)}</span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge status={row.original.status as any} />,
    },
    {
      id: "isVerified",
      header: "Verified",
      cell: ({ row }) =>
        row.original.isVerified ? (
          <Badge
            variant="secondary"
            className="bg-primary/10 text-primary rounded-full border-transparent px-3 py-0.5 text-xs font-semibold"
          >
            <I18n>Verified</I18n>
          </Badge>
        ) : (
          <span className="text-muted-foreground/40">—</span>
        ),
    },
    {
      accessorKey: "lastLoginAt",
      header: "Last Login",
      cell: ({ row }) =>
        row.original.lastLoginAt ? (
          <span className="text-muted-foreground text-sm">
            <FormattedDate date={row.original.lastLoginAt} />
          </span>
        ) : (
          <span className="text-muted-foreground/40">—</span>
        ),
    },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          <FormattedDate date={row.original.createdAt} />
        </span>
      ),
    },
    {
      accessorKey: "updatedAt",
      header: "Updated At",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          <FormattedDate date={row.original.updatedAt} />
        </span>
      ),
    },
    {
      id: "profile",
      header: "Profile",
      cell: ({ row }) =>
        // 🛠️ ফিক্সড: আইডি রিড করার সময় অপশনাল চেইনিং প্রটেকশন দেওয়া হলো
        row.original.profile?.id ? (
          <Link
            href={`/admin/profiles/${row.original.profile.id}`}
            className="text-primary text-sm hover:underline font-medium"
          >
            <I18n>View Profile</I18n>
          </Link>
        ) : (
          <span className="text-muted-foreground/40 text-sm">—</span>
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
            onEdit={() => onEdit(row.original.id)}
            onDelete={() => onDelete(row.original.id)}
          />
        </div>
      ),
    },
  ];