"use client";
import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Images } from "lucide-react";
import Image from "next/image";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Gallery } from "../types/gallery.types";

interface CreateGalleryColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createGalleryColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateGalleryColumnsProps): ColumnDef<Gallery>[] => [
  {
    id: "title",
    header: "Title",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <div className="bg-muted/50 border-border relative flex h-10 w-12 shrink-0 items-center justify-center overflow-hidden rounded-none sm:rounded-lg border">
          {row.original.coverImage ? (
            <Image
              src={row.original.coverImage}
              alt={row.original.title}
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            <Images className="text-muted-foreground/50 h-4 w-4" />
          )}
        </div>
        <span className="text-foreground block max-w-xs truncate font-medium">
          {row.original.title}
        </span>
      </div>
    ),
  },
  {
    id: "items",
    header: "Items",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original.items?.length || 0}</span>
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
