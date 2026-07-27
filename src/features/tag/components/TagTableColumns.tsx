import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { Tag } from "../types/tag.types";

interface CreateTagColumnsProps {
  locale?: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createTagColumns = ({
  locale = "en",
  onEdit,
  onDelete,
  onView,
}: CreateTagColumnsProps): ColumnDef<Tag>[] => [
    {
      accessorKey: "title",
      header: "Name",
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
        <span className="text-muted-foreground block max-w-md truncate text-sm">
          {row.original.shortDesc || "—"}
        </span>
      ),
    },
    {
      id: "blogs",
      header: "Blogs",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.blogs?.map((b: any) => ({ id: b.id, title: b.title }))}
          hrefPrefix="blogs"
          locale={locale}
        />
      ),
    },
    {
      id: "projects",
      header: "Projects",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.projects?.map((b: any) => ({
            id: b.id,
            title: b.title,
          }))}
          hrefPrefix="projects"
          locale={locale}
        />
      ),
    },
    {
      id: "services",
      header: "Services",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.services?.map((b: any) => ({
            id: b.id,
            title: b.title,
          }))}
          hrefPrefix="services"
          locale={locale}
        />
      ),
    },
    {
      id: "caseStudies",
      header: "Case Studies",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.caseStudies?.map((b: any) => ({
            id: b.id,
            title: b.title,
          }))}
          hrefPrefix="case-studies"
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
      id: "technologies",
      header: "Technologies",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.technologies?.map((b: any) => ({
            id: b.id,
            title: b.title,
          }))}
          hrefPrefix="technologies"
          locale={locale}
        />
      ),
    },
    {
      id: "skills",
      header: "Skills",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.skills?.map((b: any) => ({ id: b.id, title: b.title }))}
          hrefPrefix="skills"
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
        row.original.createdBy ? (
          <Link
            href={`/${locale}/admin/users/${row.original.createdBy.id}`}
            className="text-primary text-sm hover:underline"
          >
            {row.original.createdBy.name || row.original.createdBy.email}
          </Link>
        ) : (
          <span className="text-muted-foreground/40 text-sm">—</span>
        ),
    },
    {
      id: "updatedBy",
      header: "Updated By",
      cell: ({ row }) =>
        row.original.updatedBy ? (
          <Link
            href={`/${locale}/admin/users/${row.original.updatedBy.id}`}
            className="text-primary text-sm hover:underline"
          >
            {row.original.updatedBy.name || row.original.updatedBy.email}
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
