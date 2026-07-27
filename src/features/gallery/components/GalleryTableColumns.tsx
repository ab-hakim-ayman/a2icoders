"use client";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Images } from "lucide-react";
import Image from "next/image";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Gallery } from "../types/gallery.types";

interface CreateGalleryColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  locale?: string;
}

export const createGalleryColumns = ({
  onEdit,
  onDelete,
  onView,
  locale = "en",
}: CreateGalleryColumnsProps): ColumnDef<Gallery>[] => [
    {
      id: "title",
      header: "Title",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <div className="bg-muted/50 border-border relative flex h-10 w-12 shrink-0 items-center justify-center overflow-hidden rounded-none border sm:rounded-lg">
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
      accessorKey: "slug",
      header: "Slug",
      cell: ({ row }) => (
        <span className="text-muted-foreground font-mono text-xs">{row.original.slug}</span>
      ),
    },
    {
      accessorKey: "shortDesc",
      header: "Short Desc",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-xs truncate text-sm">
          {row.original.shortDesc || "—"}
        </span>
      ),
    },
    {
      id: "items",
      header: "Items",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.items?.map((i: any) => ({
            id: i.id,
            title: i.altText || i.url || i.id,
          }))}
          hrefPrefix="galleries"
          locale={locale}
        />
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
      id: "createdBy",
      header: "Created By",
      cell: ({ row }) => {
        const actor = row.original.createdBy;
        return (
          <span className="text-muted-foreground text-sm">{actor?.name || actor?.email || "—"}</span>
        );
      },
    },
    {
      id: "updatedBy",
      header: "Updated By",
      cell: ({ row }) => {
        const actor = row.original.updatedBy;
        return (
          <span className="text-muted-foreground text-sm">{actor?.name || actor?.email || "—"}</span>
        );
      },
    },
    {
      accessorKey: "publishedAt",
      header: "Published At",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.publishedAt ? <FormattedDate date={row.original.publishedAt} /> : "—"}
        </span>
      ),
    },
    {
      accessorKey: "archivedAt",
      header: "Archived At",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.archivedAt ? <FormattedDate date={row.original.archivedAt} /> : "—"}
        </span>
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
