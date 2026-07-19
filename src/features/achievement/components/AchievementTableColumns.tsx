import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Achievement } from "../types/achievement.types";

interface CreateAchievementColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createAchievementColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateAchievementColumnsProps): ColumnDef<Achievement>[] => [
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => (
      <span className="text-foreground block max-w-xs truncate font-medium">
        {row.original.title}
      </span>
    ),
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm font-semibold tracking-wider uppercase">
        {row.original.type || "—"}
      </span>
    ),
  },
  {
    accessorKey: "issuer",
    header: "Issuer",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original.issuer || "—"}</span>
    ),
  },
  {
    accessorKey: "achievedAt",
    header: "Achieved At",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">
        {row.original.achievedAt ? <FormattedDate date={row.original.achievedAt} /> : "—"}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.original.status as any} />,
  },
  {
    accessorKey: "isFeatured",
    header: "Featured",
    cell: ({ row }) =>
      row.original.isFeatured ? (
        <Badge
          variant="secondary"
          className="bg-primary/10 text-primary rounded-full border-transparent px-2.5 py-0.5 text-xs font-semibold"
        >
          <I18n>Featured</I18n>
        </Badge>
      ) : (
        <span className="text-muted-foreground/40">—</span>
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
