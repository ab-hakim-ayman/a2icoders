"use client";
import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Star } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { Testimonial } from "../types/testimonial.types";

interface CreateTestimonialColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createTestimonialColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateTestimonialColumnsProps): ColumnDef<Testimonial>[] => [
  {
    accessorKey: "authorName",
    header: "Author Name",
    cell: ({ row }) => (
      <span className="text-foreground block max-w-xs truncate font-medium">
        {row.original.authorName}
      </span>
    ),
  },
  {
    accessorKey: "rating",
    header: "Rating",
    cell: ({ row }) => (
      <span className="text-warning inline-flex items-center gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${i < row.original.rating ? "fill-current" : "text-muted-foreground/30"}`}
          />
        ))}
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
        <span className="border-primary/20 bg-primary/10 text-primary inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold">
          <I18n>Featured</I18n>
        </span>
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
