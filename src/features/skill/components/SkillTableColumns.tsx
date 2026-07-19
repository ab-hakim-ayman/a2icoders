import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Skill } from "../types/skill.types";

interface CreateSkillColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createSkillColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateSkillColumnsProps): ColumnDef<Skill>[] => [
  {
    accessorKey: "title",
    header: "Name",
    cell: ({ row }) => (
      <span className="text-foreground block max-w-xs truncate font-medium">
        {row.original.icon && row.original.icon.length <= 3 && !/\s/.test(row.original.icon) && (
          <span className="mr-2">{row.original.icon}</span>
        )}
        {row.original.title}
      </span>
    ),
  },
  {
    accessorKey: "order",
    header: "Order",
    cell: ({ row }) => (
      <span className="text-muted-foreground font-mono text-sm">{row.original.order}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.original.status as any} />,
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
