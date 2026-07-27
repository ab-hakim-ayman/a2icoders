import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Client } from "../types/client.types";

interface CreateClientColumnsProps {
  locale: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createClientColumns = ({
  locale,
  onEdit,
  onDelete,
  onView,
}: CreateClientColumnsProps): ColumnDef<Client>[] => [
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
        <span className="text-muted-foreground block max-w-[200px] truncate text-sm">
          {row.original.shortDesc || "—"}
        </span>
      ),
    },
    {
      accessorKey: "website",
      header: "Website",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[150px] truncate text-sm">
          {row.original.website || "—"}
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
      id: "projects",
      header: "Projects",
      cell: ({ row }) => (
        <RelationCell
          items={(row.original as any).projects?.map((p: any) => ({ id: p.id, title: p.title }))}
          hrefPrefix="projects"
          locale={locale}
        />
      ),
    },
    {
      id: "testimonials",
      header: "Testimonials",
      cell: ({ row }) => (
        <RelationCell
          items={(row.original as any).testimonials?.map((t: any) => ({ id: t.id, title: t.title }))}
          hrefPrefix="testimonials"
          locale={locale}
        />
      ),
    },
    {
      accessorKey: "publishedAt",
      header: "Published",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.publishedAt ? <FormattedDate date={row.original.publishedAt} /> : "—"}
        </span>
      ),
    },
    {
      id: "createdBy",
      header: "Created By",
      cell: ({ row }) => {
        const actor = row.original.createdBy;
        return actor ? (
          <Link
            href={`/${locale}/admin/users/${actor.id}`}
            className="text-primary hover:text-primary/80 text-sm underline-offset-2 hover:underline"
          >
            {actor.profile?.fullName || actor.name || actor.email}
          </Link>
        ) : (
          <span className="text-muted-foreground text-sm">—</span>
        );
      },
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
      id: "updatedBy",
      header: "Updated By",
      cell: ({ row }) => {
        const actor = row.original.updatedBy;
        return actor ? (
          <Link
            href={`/${locale}/admin/users/${actor.id}`}
            className="text-primary hover:text-primary/80 text-sm underline-offset-2 hover:underline"
          >
            {actor.profile?.fullName || actor.name || actor.email}
          </Link>
        ) : (
          <span className="text-muted-foreground text-sm">—</span>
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
