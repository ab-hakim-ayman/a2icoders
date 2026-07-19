import { FormattedDate } from "@/shared/components/FormattedDate";
import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { SiteInfoRecord } from "../types/site-info.types";

interface CreateSiteInfoColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createSiteInfoColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateSiteInfoColumnsProps): ColumnDef<SiteInfoRecord>[] => [
  {
    accessorKey: "siteTitle",
    header: "Title",
    cell: ({ row }) => (
      <span className="text-foreground block max-w-xs truncate font-medium">
        {row.original.siteTitle}
      </span>
    ),
  },
  {
    accessorKey: "companyTitle",
    header: "Company",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original.companyTitle}</span>
    ),
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original.email || "—"}</span>
    ),
  },
  {
    accessorKey: "updatedAt",
    header: "Updated",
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
          onDelete={() => onDelete(row.original.id)}
        />
      </div>
    ),
  },
];
