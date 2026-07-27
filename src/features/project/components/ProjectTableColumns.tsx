import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import Link from "next/link";
import { Project } from "../types/project.types";

interface CreateProjectColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  locale?: string;
}

export const createProjectColumns = ({
  onEdit,
  onDelete,
  onView,
  locale = "en",
}: CreateProjectColumnsProps): ColumnDef<Project>[] => [
    {
      accessorKey: "title",
      header: "Title",
      cell: ({ row }) => (
        <Link
          href={`/${locale}/admin/projects/${row.original.id}`}
          className="text-foreground block max-w-xs truncate font-medium hover:underline"
        >
          {row.original.title}
        </Link>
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
      header: "Description",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[200px] truncate text-sm">
          {row.original.shortDesc || "—"}
        </span>
      ),
    },
    {
      id: "client",
      header: "Client",
      cell: ({ row }) => {
        const client = row.original.client;
        if (!client) return <span className="text-muted-foreground text-sm">—</span>;
        return (
          <Link
            href={`/${locale}/admin/clients/${client.id}`}
            className="text-muted-foreground hover:text-foreground text-sm hover:underline"
          >
            {client.title}
          </Link>
        );
      },
    },
    {
      id: "industry",
      header: "Industry",
      cell: ({ row }) => {
        const industry = row.original.industry;
        if (!industry) return <span className="text-muted-foreground text-sm">—</span>;
        return (
          <Link
            href={`/${locale}/admin/industries/${industry.id}`}
            className="text-muted-foreground hover:text-foreground text-sm hover:underline"
          >
            {industry.title}
          </Link>
        );
      },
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
      id: "technologies",
      header: "Tech",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.technologies?.map((t: any) => ({ id: t.id, title: t.title }))}
          hrefPrefix="technologies"
          locale={locale}
        />
      ),
    },
    {
      id: "services",
      header: "Services",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.services?.map((s: any) => ({ id: s.id, title: s.title }))}
          hrefPrefix="services"
          locale={locale}
        />
      ),
    },
    {
      id: "caseStudy",
      header: "Case Study",
      cell: ({ row }) => {
        const cs = row.original.caseStudy;
        if (!cs) return <span className="text-muted-foreground/40">—</span>;
        return (
          <Link
            href={`/${locale}/admin/case-studies/${cs.id}`}
            className="text-muted-foreground hover:text-foreground text-sm hover:underline"
          >
            {cs.title}
          </Link>
        );
      },
    },
    {
      accessorKey: "liveUrl",
      header: "Live URL",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[150px] truncate text-sm">
          {row.original.liveUrl ? row.original.liveUrl.replace(/^https?:\/\//, "") : "—"}
        </span>
      ),
    },
    {
      accessorKey: "githubUrl",
      header: "GitHub",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[150px] truncate text-sm">
          {row.original.githubUrl ? row.original.githubUrl.replace(/^https?:\/\//, "") : "—"}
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
      accessorKey: "startDate",
      header: "Start Date",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.startDate ? <FormattedDate date={row.original.startDate} /> : "—"}
        </span>
      ),
    },
    {
      accessorKey: "endDate",
      header: "End Date",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.endDate ? <FormattedDate date={row.original.endDate} /> : "—"}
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
