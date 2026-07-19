import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Industry } from "../types/industry.types";

interface CreateIndustryColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createIndustryColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateIndustryColumnsProps): ColumnDef<Industry>[] => [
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
    accessorKey: "slug",
    header: "Slug",
    cell: ({ row }) => (
      <span className="text-muted-foreground font-mono text-xs">{row.original.slug}</span>
    ),
  },
  {
    id: "services",
    header: "Services",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original._count?.services || 0}</span>
    ),
  },
  {
    id: "projects",
    header: "Projects",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original._count?.projects || 0}</span>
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
    accessorKey: "order",
    header: "Order",
    cell: ({ row }) => <span className="text-muted-foreground text-sm">{row.original.order}</span>,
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
