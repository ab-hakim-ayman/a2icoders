import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { enumLabel } from "@/shared/utils/enum-label";
import { Career } from "../types/career.types";

interface CreateCareerColumnsProps {
  locale: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createCareerColumns = ({
  locale,
  onEdit,
  onDelete,
  onView,
}: CreateCareerColumnsProps): ColumnDef<Career>[] => [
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
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">{row.original.location}</span>
      ),
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">{enumLabel(row.original.type)}</span>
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
      accessorKey: "salaryRange",
      header: "Salary Range",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">{row.original.salaryRange || "—"}</span>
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
      id: "isOpen",
      header: "Is Open",
      cell: ({ row }) =>
        row.original.isOpen ? (
          <span className="bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium">
            <I18n>Open</I18n>
          </span>
        ) : (
          <span className="bg-muted text-muted-foreground border-border inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium">
            <I18n>Closed</I18n>
          </span>
        ),
    },
    {
      id: "applicationDeadline",
      header: "Deadline",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.applicationDeadline ? (
            <FormattedDate date={row.original.applicationDeadline} />
          ) : (
            "—"
          )}
        </span>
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
