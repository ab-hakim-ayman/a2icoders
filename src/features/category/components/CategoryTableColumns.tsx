import Link from "next/link";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { Badge } from "@/components/ui/badge";
import { Category } from "../types/category.types";

interface CreateCategoryColumnsProps {
  locale: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createCategoryColumns = ({
  locale,
  onEdit,
  onDelete,
  onView,
}: CreateCategoryColumnsProps): ColumnDef<Category>[] => [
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
      accessorKey: "scope",
      header: "Scope",
      cell: ({ row }) => (
        <Badge
          variant="outline"
          className="border-border text-muted-foreground rounded-full px-3 py-0.5 text-xs font-medium"
        >
          {row.original.scope}
        </Badge>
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
      id: "faqs",
      header: "FAQs",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.faqs?.map((b: any) => ({ id: b.id, title: b.question }))}
          hrefPrefix="faqs"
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
      accessorKey: "order",
      header: "Order",
      cell: ({ row }) => <span className="text-muted-foreground text-sm">{row.original.order}</span>,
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
