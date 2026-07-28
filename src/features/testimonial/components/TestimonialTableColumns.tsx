"use client";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { RelationCell } from "@/shared/components/tables/RelationCell";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { Star } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { Testimonial } from "../types/testimonial.types";

interface CreateTestimonialColumnsProps {
  locale?: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createTestimonialColumns = ({
  locale = "en",
  onEdit,
  onDelete,
  onView,
}: CreateTestimonialColumnsProps): ColumnDef<Testimonial>[] => [
    {
      accessorKey: "authorName",
      header: "Author Name",
      cell: ({ row }) => (
        <span className="text-foreground block max-w-xs truncate font-medium">
          {row.original.authorName}
        </span>
      ),
    },
    {
      accessorKey: "message",
      header: "Message",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-md truncate text-sm">
          {row.original.message.length > 80
            ? row.original.message.slice(0, 80) + "..."
            : row.original.message}
        </span>
      ),
    },
    {
      accessorKey: "rating",
      header: "Rating",
      cell: ({ row }) => (
        <span className="text-warning inline-flex items-center gap-0.5">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${i < row.original.rating ? "fill-current" : "text-muted-foreground/30"}`}
            />
          ))}
        </span>
      ),
    },
    {
      id: "source",
      header: "Source",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm capitalize">
          {row.original.source.split("_").join(" ").toLowerCase()}
        </span>
      ),
    },
    {
      id: "type",
      header: "Type",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm capitalize">
          {row.original.type.toLowerCase()}
        </span>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) =>
        row.original.email ? (
          <span className="text-muted-foreground text-sm">{row.original.email}</span>
        ) : (
          <span className="text-muted-foreground/40">—</span>
        ),
    },
    {
      id: "client",
      header: "Client",
      cell: ({ row }) =>
        row.original.clientId ? (
          <Link
            href={`/${locale}/admin/clients/${row.original.clientId}`}
            className="text-primary text-sm hover:underline"
          >
            {(row.original as any).client?.title || row.original.clientId.slice(0, 8) + "..."}
          </Link>
        ) : (
          <span className="text-muted-foreground/40 text-sm">—</span>
        ),
    },
    {
      id: "employee",
      header: "Employee",
      cell: ({ row }) =>
        row.original.employeeId ? (
          <Link
            href={`/${locale}/admin/users/${row.original.employeeId}`}
            className="text-primary text-sm hover:underline"
          >
            {(row.original as any).employee?.name || row.original.employeeId.slice(0, 8) + "..."}
          </Link>
        ) : (
          <span className="text-muted-foreground/40 text-sm">—</span>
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
          <span className="border-primary/20 bg-primary/10 text-primary inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold">
            <I18n>Featured</I18n>
          </span>
        ) : (
          <span className="text-muted-foreground/40">—</span>
        ),
    },
    {
      accessorKey: "order",
      header: "Order",
      cell: ({ row }) => <span className="text-muted-foreground text-sm">{row.original.order}</span>,
    },
    {
      id: "caseStudies",
      header: "Case Studies",
      cell: ({ row }) => (
        <RelationCell
          items={(row.original as any).caseStudies?.map((cs: any) => ({
            id: cs.id,
            title: cs.title,
          }))}
          hrefPrefix="case-studies"
          locale={locale}
        />
      ),
    },
    {
      id: "services",
      header: "Services",
      cell: ({ row }) => (
        <RelationCell
          items={(row.original as any).services?.map((s: any) => ({ id: s.id, title: s.title }))}
          hrefPrefix="services"
          locale={locale}
        />
      ),
    },
    {
      accessorKey: "submittedAt",
      header: "Submitted At",
      cell: ({ row }) =>
        row.original.submittedAt ? (
          <span className="text-muted-foreground text-sm">
            <FormattedDate date={row.original.submittedAt} />
          </span>
        ) : (
          <span className="text-muted-foreground/40">—</span>
        ),
    },
    {
      accessorKey: "consentAt",
      header: "Consent At",
      cell: ({ row }) =>
        row.original.consentAt ? (
          <span className="text-muted-foreground text-sm">
            <FormattedDate date={row.original.consentAt} />
          </span>
        ) : (
          <span className="text-muted-foreground/40">—</span>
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
