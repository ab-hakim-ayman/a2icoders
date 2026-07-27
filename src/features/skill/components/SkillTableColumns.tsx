import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { Badge } from "@/components/ui/badge";
import { FormattedDate } from "@/shared/components/FormattedDate";
import Link from "next/link";
import { Skill } from "../types/skill.types";

interface CreateSkillColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  locale?: string;
}

export const createSkillColumns = ({
  onEdit,
  onDelete,
  onView,
  locale = "en",
}: CreateSkillColumnsProps): ColumnDef<Skill>[] => [
    {
      accessorKey: "title",
      header: "Name",
      cell: ({ row }) => (
        <Link
          href={`/${locale}/admin/skills/${row.original.id}`}
          className="text-foreground block max-w-xs truncate font-medium hover:underline"
        >
          {row.original.icon && row.original.icon.length <= 3 && !/\s/.test(row.original.icon) && (
            <span className="mr-2">{row.original.icon}</span>
          )}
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
      accessorKey: "order",
      header: "Order",
      cell: ({ row }) => (
        <span className="text-muted-foreground font-mono text-sm">{row.original.order}</span>
      ),
    },
    {
      id: "categories",
      header: "Categories",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.categories?.map((c: any) => ({ id: c.id, title: c.title }))}
          hrefPrefix="categories"
          locale={locale}
        />
      ),
    },
    {
      id: "tags",
      header: "Tags",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.tags?.map((t: any) => ({ id: t.id, title: t.title }))}
          hrefPrefix="tags"
          locale={locale}
        />
      ),
    },
    {
      id: "profiles",
      header: "Profiles",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.profiles?.map((p: any) => ({
            id: p.id,
            title: p.fullName || p.headline || p.id,
          }))}
          hrefPrefix="profiles"
          locale={locale}
        />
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
        const user = (row.original as any).createdBy;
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
        const user = (row.original as any).updatedBy;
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
