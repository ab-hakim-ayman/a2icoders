import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Blog } from "../types/blog.types";

interface CreateBlogColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createBlogColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateBlogColumnsProps): ColumnDef<Blog>[] => [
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
    id: "author",
    header: "Author",
    cell: ({ row }) => {
      const actor = row.original.createdBy;
      return (
        <span className="text-muted-foreground text-sm">
          {actor?.profile?.fullName || actor?.name || actor?.email || "—"}
        </span>
      );
    },
  },
  {
    id: "categories",
    header: "Categories",
    cell: ({ row }) => {
      const cats = row.original.categories;
      return (
        <span className="text-muted-foreground text-sm">
          {cats && cats.length > 0 ? cats.map((c) => c.title).join(", ") : "—"}
        </span>
      );
    },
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
          className="bg-primary/10 text-primary rounded-full border-transparent px-2.5 py-0.5 text-xs font-semibold"
        >
          <I18n>Featured</I18n>
        </Badge>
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
