import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Faq } from "../types/faq.types";

interface CreateFaqColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  locale?: string;
}

export const createFaqColumns = ({
  onEdit,
  onDelete,
  onView,
  locale = "en",
}: CreateFaqColumnsProps): ColumnDef<Faq>[] => [
    {
      accessorKey: "question",
      header: "Question",
      cell: ({ row }) => (
        <span className="text-foreground block max-w-xs truncate font-medium">
          {row.original.question}
        </span>
      ),
    },
    {
      id: "answer",
      header: "Answer",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-md truncate text-sm">
          {row.original.answer
            ? row.original.answer.substring(0, 100) + (row.original.answer.length > 100 ? "..." : "")
            : "—"}
        </span>
      ),
    },
    {
      id: "categories",
      header: "Categories",
      cell: ({ row }) => {
        const cats = row.original.categories;
        return cats && cats.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {cats.map((cat) => (
              <Link
                key={cat.id}
                href={`/${locale}/admin/categories/${cat.id}`}
                className="text-primary hover:text-primary/80 text-xs font-medium hover:underline"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        ) : (
          <span className="text-muted-foreground/40">—</span>
        );
      },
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
          <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium">
            <I18n>Featured</I18n>
          </span>
        ) : (
          <span className="text-muted-foreground/40">—</span>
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
