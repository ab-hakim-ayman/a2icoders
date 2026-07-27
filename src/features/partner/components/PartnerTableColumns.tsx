import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import { FormattedDate } from "@/shared/components/FormattedDate";
import Link from "next/link";
import I18n from "@/shared/components/I18n";
import { enumLabel } from "@/shared/utils/enum-label";
import { Partner } from "../types/partner.types";

interface CreatePartnerColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  locale?: string;
}

export const createPartnerColumns = ({
  onEdit,
  onDelete,
  onView,
  locale = "en",
}: CreatePartnerColumnsProps): ColumnDef<Partner>[] => [
    {
      accessorKey: "title",
      header: "Title",
      cell: ({ row }) => (
        <Link
          href={`/${locale}/admin/partners/${row.original.id}`}
          className="text-foreground block max-w-xs truncate font-medium hover:underline"
        >
          {row.original.title}
        </Link>
      ),
    },
    {
      accessorKey: "shortDesc",
      header: "Description",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[200px] truncate text-sm">
          {row.original.shortDesc || "—"}
        </span>
      ),
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-xs tracking-wider">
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
      accessorKey: "website",
      header: "Website",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[180px] truncate">
          {row.original.website ? row.original.website.replace(/^https?:\/\//, "") : "—"}
        </span>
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
