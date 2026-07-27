import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { CaseStudy } from "../types/case-study.types";

interface CreateCaseStudyColumnsProps {
  locale: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createCaseStudyColumns = ({
  locale,
  onEdit,
  onDelete,
  onView,
}: CreateCaseStudyColumnsProps): ColumnDef<CaseStudy>[] => [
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
      id: "project",
      header: "Project",
      cell: ({ row }) => {
        const project = row.original.project;
        return project ? (
          <Link
            href={`/${locale}/admin/projects/${project.id}`}
            className="text-primary hover:text-primary/80 text-sm underline-offset-2 hover:underline"
          >
            {project.title}
          </Link>
        ) : (
          <span className="text-muted-foreground text-sm">—</span>
        );
      },
    },
    {
      id: "client",
      header: "Client",
      cell: ({ row }) => {
        const client = row.original.project?.client;
        return client ? (
          <Link
            href={`/${locale}/admin/clients/${client.id}`}
            className="text-primary hover:text-primary/80 text-sm underline-offset-2 hover:underline"
          >
            {client.title}
          </Link>
        ) : (
          <span className="text-muted-foreground text-sm">—</span>
        );
      },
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
      id: "categories",
      header: "Categories",
      cell: ({ row }) => {
        const cats = row.original.categories;
        return (
          <span className="text-muted-foreground text-sm">
            {cats && cats.length > 0
              ? cats
                .map((c) => (
                  <Link
                    key={c.id}
                    href={`/${locale}/admin/categories/${c.id}`}
                    className="text-primary hover:text-primary/80 underline-offset-2 hover:underline"
                  >
                    {c.title}
                  </Link>
                ))
                .reduce<React.ReactNode[]>((acc, link, i) => {
                  acc.push(link);
                  if (i < cats.length - 1) acc.push(", ");
                  return acc;
                }, [])
              : "—"}
          </span>
        );
      },
    },
    {
      id: "tags",
      header: "Tags",
      cell: ({ row }) => {
        const tags = row.original.tags;
        return (
          <span className="text-muted-foreground text-sm">
            {tags && tags.length > 0
              ? tags
                .map((t) => (
                  <Link
                    key={t.id}
                    href={`/${locale}/admin/tags/${t.id}`}
                    className="text-primary hover:text-primary/80 underline-offset-2 hover:underline"
                  >
                    {t.title}
                  </Link>
                ))
                .reduce<React.ReactNode[]>((acc, link, i) => {
                  acc.push(link);
                  if (i < tags.length - 1) acc.push(", ");
                  return acc;
                }, [])
              : "—"}
          </span>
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
      id: "testimonials",
      header: "Testimonials",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.testimonials?.map((t: any) => ({ id: t.id, title: t.title }))}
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
