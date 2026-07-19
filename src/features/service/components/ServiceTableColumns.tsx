"use client";
import { Settings } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import Image from "next/image";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Service } from "../types/service.types";

interface CreateServiceColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createServiceColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateServiceColumnsProps): ColumnDef<Service>[] => [
  {
    id: "icon",
    header: "Icon",
    cell: ({ row }) => {
      const icon = row.original.icon;
      return (
        <div className="text-primary flex h-8 w-8 shrink-0 items-center justify-center">
          {icon?.includes("/") || icon?.includes(".") ? (
            <div className="relative h-full w-full">
              <Image
                src={icon || ""}
                alt={row.original.title}
                fill
                sizes="32px"
                className="object-contain p-1"
              />
            </div>
          ) : icon ? (
            <span className="text-sm">{icon}</span>
          ) : (
            <Settings className="h-4 w-4" />
          )}
        </div>
      );
    },
  },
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
