import { ColumnDef } from "@tanstack/react-table";
import type { QuoteRecord } from "../types/quote.types";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { enumLabel } from "@/shared/utils/enum-label";
import Link from "next/link";

interface CreateQuoteColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  locale?: string;
}

export const createQuoteColumns = ({
  onEdit,
  onDelete,
  onView,
  locale = "en",
}: CreateQuoteColumnsProps): ColumnDef<QuoteRecord>[] => [
    {
      accessorKey: "title",
      header: "Quote",
      cell: ({ row }) => (
        <Link
          href={`/${locale}/admin/quotes/${row.original.id}`}
          className="text-foreground block max-w-xs truncate font-medium hover:underline"
        >
          {row.original.title || row.original.quote.substring(0, 80)}
        </Link>
      ),
    },
    {
      id: "author",
      header: "Author",
      cell: ({ row }) => {
        const name = row.original.authorProfile?.fullName || row.original.authorName || "—";
        const designation =
          row.original.authorProfile?.designation || row.original.authorDesignation || "";
        return (
          <div className="space-y-0.5">
            <span className="text-foreground text-sm font-medium">{name}</span>
            {designation && <div className="text-muted-foreground text-xs">{designation}</div>}
          </div>
        );
      },
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => (
        <span className="text-muted-foreground font-mono text-xs">
          {enumLabel(row.original.type)}
        </span>
      ),
    },
    {
      accessorKey: "order",
      header: "Order",
      cell: ({ row }) => (
        <span className="text-muted-foreground font-mono text-sm">{row.original.order}</span>
      ),
    },
    {
      accessorKey: "isFeatured",
      header: "Featured",
      cell: ({ row }) =>
        row.original.isFeatured ? (
          <Badge
            variant="secondary"
            className="bg-primary/10 text-primary rounded-full border-transparent px-3 py-0.5 text-xs font-semibold"
          >
            <I18n>Featured</I18n>
          </Badge>
        ) : (
          <span className="text-muted-foreground/40">—</span>
        ),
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
      id: "createdBy",
      header: "Created By",
      cell: ({ row }) => {
        const user = row.original.createdBy;
        if (!user) return <span className="text-muted-foreground text-sm">—</span>;
        return (
          <Link
            href={`/${locale}/admin/users/${user.id}`}
            className="text-muted-foreground hover:text-foreground text-sm hover:underline"
          >
            {user.name || user.email}
          </Link>
        );
      },
    },
    {
      id: "updatedBy",
      header: "Updated By",
      cell: ({ row }) => {
        const user = row.original.updatedBy;
        if (!user) return <span className="text-muted-foreground text-sm">—</span>;
        return (
          <Link
            href={`/${locale}/admin/users/${user.id}`}
            className="text-muted-foreground hover:text-foreground text-sm hover:underline"
          >
            {user.name || user.email}
          </Link>
        );
      },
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
