"use client";
import { Settings } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import Image from "next/image";
import Link from "next/link";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Service } from "../types/service.types";

interface CreateServiceColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  locale?: string;
}

export const createServiceColumns = ({
  onEdit,
  onDelete,
  onView,
  locale = "en",
}: CreateServiceColumnsProps): ColumnDef<Service>[] => [
    {
      id: "icon",
      header: "Icon",
      cell: ({ row }) => {
        const icon = row.original.icon;
        return (
          <div className="text-primary flex h-8 w-8 shrink-0 items-center justify-center">
            {icon?.includes("/") || icon?.includes(".") ? (
              <div className="relative h-full w-full">
                <Image
                  src={icon || ""}
                  alt={row.original.title}
                  fill
                  sizes="32px"
                  className="object-contain p-1"
                />
              </div>
            ) : icon ? (
              <span className="text-sm">{icon}</span>
            ) : (
              <Settings className="h-4 w-4" />
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "title",
      header: "Title",
      cell: ({ row }) => (
        <Link
          href={`/${locale}/admin/services/${row.original.id}`}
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
      accessorKey: "order",
      header: "Order",
      cell: ({ row }) => <span className="text-muted-foreground text-sm">{row.original.order}</span>,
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
      id: "industries",
      header: "Industries",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.industries?.map((i: any) => ({ id: i.id, title: i.title }))}
          hrefPrefix="industries"
          locale={locale}
        />
      ),
    },
    {
      id: "technologies",
      header: "Technologies",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.technologies?.map((t: any) => ({ id: t.id, title: t.title }))}
          hrefPrefix="technologies"
          locale={locale}
        />
      ),
    },
    {
      id: "projects",
      header: "Projects",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.projects?.map((p: any) => ({ id: p.id, title: p.title }))}
          hrefPrefix="projects"
          locale={locale}
        />
      ),
    },
    {
      id: "faqs",
      header: "FAQs",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.faqs?.map((f: any) => ({ id: f.id, title: f.question }))}
          hrefPrefix="faqs"
          locale={locale}
        />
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
      id: "specializations",
      header: "Specializations",
      cell: ({ row }) => (
        <RelationCell
          items={row.original.specializations?.map((s: any) => ({ id: s.id, title: s.title }))}
          hrefPrefix="specializations"
          locale={locale}
        />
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
