import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Faq } from "../types/faq.types";

interface CreateFaqColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createFaqColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateFaqColumnsProps): ColumnDef<Faq>[] => [
  {
    accessorKey: "question",
    header: "Question",
    cell: ({ row }) => (
      <span className="text-foreground block max-w-xs truncate font-medium">
        {row.original.question}
      </span>
    ),
  },
  {
    id: "answer",
    header: "Answer",
    cell: ({ row }) => (
      <span className="text-muted-foreground block max-w-md truncate text-sm">
        {row.original.answer
          ? row.original.answer.substring(0, 100) + (row.original.answer.length > 100 ? "..." : "")
          : "—"}
      </span>
    ),
  },
  {
    accessorKey: "order",
    header: "Order",
    cell: ({ row }) => <span className="text-muted-foreground text-sm">{row.original.order}</span>,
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
        <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium">
          <I18n>Featured</I18n>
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
