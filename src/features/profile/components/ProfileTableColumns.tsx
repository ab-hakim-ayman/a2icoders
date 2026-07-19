import { ColumnDef } from "@tanstack/react-table";
import type { AdminProfileRecord } from "../types/profile.types";
import { Badge } from "@/components/ui/badge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";

interface CreateProfileColumnsProps {
  onView: (id: string) => void;
  onEdit: (id: string) => void;
}

export function createProfileColumns({
  onView,
  onEdit,
}: CreateProfileColumnsProps): ColumnDef<AdminProfileRecord>[] {
  return [
    {
      accessorKey: "fullName",
      header: "Full Name",
      cell: ({ row }) => (
        <span className="text-foreground block max-w-xs truncate font-medium">
          {row.original.fullName}
        </span>
      ),
    },
    {
      accessorKey: "designation",
      header: "Designation",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.designation || "\u2014"}
        </span>
      ),
    },
    {
      id: "email",
      header: "Email",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">{row.original.user.email}</span>
      ),
    },
    {
      accessorKey: "isPublic",
      header: "Is Public",
      cell: ({ row }) =>
        row.original.isPublic ? (
          <Badge className="bg-success/10 text-success border-success/20 rounded-full border px-2.5 py-0.5 text-xs font-semibold">
            <>
              <I18n>Public</I18n>
            </>
          </Badge>
        ) : (
          <Badge className="bg-warning/10 text-warning border-warning/20 rounded-full border px-2.5 py-0.5 text-xs font-semibold">
            <>
              <I18n>Private</I18n>
            </>
          </Badge>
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
      id: "actions",
      header: () => <div className="text-right">Actions</div>,
      cell: ({ row }) => (
        <div className="text-right">
          <RowActionDispatcher
            row={row.original}
            onView={() => onView(row.original.id)}
            onEdit={() => onEdit(row.original.id)}
          />
        </div>
      ),
    },
  ];
}
