import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Technology } from "../types/technology.types";

interface CreateTechnologyColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createTechnologyColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateTechnologyColumnsProps): ColumnDef<Technology>[] => [
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => {
      const tech = row.original;
      const isImage = tech.logo?.includes("/") || tech.logo?.includes(".");
      return (
        <div className="flex items-center gap-3 font-medium">
          <span className="text-primary flex h-8 w-8 shrink-0 items-center justify-center text-xs font-bold">
            {isImage ? (
              <span className="relative h-full w-full overflow-hidden">
                <Image
                  src={tech.logo!}
                  alt={tech.title}
                  fill
                  sizes="32px"
                  unoptimized
                  className="object-contain p-1"
                />
              </span>
            ) : (
              tech.logo?.trim() || tech.title.slice(0, 2).toUpperCase()
            )}
          </span>
          <span className="text-foreground truncate">{tech.title}</span>
        </div>
      );
    },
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
    accessorKey: "order",
    header: "Order",
    cell: ({ row }) => (
      <span className="text-muted-foreground font-mono text-sm">{row.original.order}</span>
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
