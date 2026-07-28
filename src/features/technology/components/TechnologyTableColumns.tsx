import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import Link from "next/link";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Technology } from "../types/technology.types";

interface CreateTechnologyColumnsProps {
  locale?: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createTechnologyColumns = ({
  locale = "en",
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
      accessorKey: "shortDesc",
      header: "Short Desc",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-md truncate text-sm">
          {row.original.shortDesc || "—"}
        </span>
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
      id: "projects",
      header: "Projects",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.projects?.map((p) => ({ id: p.id, title: p.title }))}
          hrefPrefix="projects"
          locale={locale}
        />
      ),
    },
    {
      accessorKey: "publishedAt",
      header: "Published At",
      cell: ({ row }) =>
        row.original.publishedAt ? (
          <span className="text-muted-foreground text-sm">
            <FormattedDate date={row.original.publishedAt} />
          </span>
        ) : (
          <span className="text-muted-foreground/40">—</span>
        ),
    },
    {
      accessorKey: "archivedAt",
      header: "Archived At",
      cell: ({ row }) =>
        row.original.archivedAt ? (
          <span className="text-muted-foreground text-sm">
            <FormattedDate date={row.original.archivedAt} />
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
      accessorKey: "updatedAt",
      header: "Updated At",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          <FormattedDate date={row.original.updatedAt} />
        </span>
      ),
    },
    {
      id: "createdBy",
      header: "Created By",
      cell: ({ row }) =>
        (row.original as any).createdBy ? (
          <Link
            href={`/${locale}/admin/users/${(row.original as any).createdBy.id}`}
            className="text-primary text-sm hover:underline"
          >
            {(row.original as any).createdBy.name || (row.original as any).createdBy.email}
          </Link>
        ) : (
          <span className="text-muted-foreground/40 text-sm">—</span>
        ),
    },
    {
      id: "updatedBy",
      header: "Updated By",
      cell: ({ row }) =>
        (row.original as any).updatedBy ? (
          <Link
            href={`/${locale}/admin/users/${(row.original as any).updatedBy.id}`}
            className="text-primary text-sm hover:underline"
          >
            {(row.original as any).updatedBy.name || (row.original as any).updatedBy.email}
          </Link>
        ) : (
          <span className="text-muted-foreground/40 text-sm">—</span>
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
