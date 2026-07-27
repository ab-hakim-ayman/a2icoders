import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Event } from "../types/event.types";

interface CreateEventColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  locale?: string;
}

export const createEventColumns = ({
  onEdit,
  onDelete,
  onView,
  locale = "en",
}: CreateEventColumnsProps): ColumnDef<Event>[] => [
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
      accessorKey: "shortDesc",
      header: "Short Desc",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-xs truncate text-sm">
          {row.original.shortDesc || "—"}
        </span>
      ),
    },
    {
      id: "format",
      header: "Format",
      cell: ({ row }) => <span className="text-muted-foreground text-sm">{row.original.format}</span>,
    },
    {
      id: "startsAt",
      header: "Starts",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          <FormattedDate date={row.original.startsAt} />
        </span>
      ),
    },
    {
      id: "endsAt",
      header: "Ends",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.endsAt ? <FormattedDate date={row.original.endsAt} /> : "—"}
        </span>
      ),
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[120px] truncate text-sm">
          {row.original.location || "—"}
        </span>
      ),
    },
    {
      accessorKey: "capacity",
      header: "Capacity",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">{row.original.capacity ?? "—"}</span>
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
      id: "isFree",
      header: "Is Free",
      cell: ({ row }) =>
        row.original.isFree ? (
          <span className="bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium">
            <I18n>Free</I18n>
          </span>
        ) : (
          <span className="text-muted-foreground/40">—</span>
        ),
    },
    {
      id: "faqs",
      header: "FAQs",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.faqs?.map((f: any) => ({ id: f.id, title: f.question }))}
          hrefPrefix="faqs"
          locale={locale}
        />
      ),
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
