import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { UserRecord } from "../types/user.types";

interface CreateUserColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createUserColumns = ({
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
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => (
      <span className="text-foreground text-sm font-medium">{row.original.role}</span>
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
          className="bg-primary/10 text-primary rounded-full border-transparent px-2.5 py-0.5 text-xs font-semibold"
        >
          <>
            <I18n>Verified</I18n>
          </>
        </Badge>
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
