import { FormattedDate } from "@/shared/components/FormattedDate";
import { ColumnDef } from "@tanstack/react-table";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import Link from "next/link";
import { SiteInfoRecord } from "../types/site-info.types";

interface CreateSiteInfoColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  locale?: string;
}

export const createSiteInfoColumns = ({
  onEdit,
  onDelete,
  onView,
  locale = "en",
}: CreateSiteInfoColumnsProps): ColumnDef<SiteInfoRecord>[] => [
  {
    accessorKey: "siteTitle",
    header: "Title",
    cell: ({ row }) => (
      <Link
        href={`/${locale}/admin/site-info/${row.original.id}`}
        className="text-foreground block max-w-xs truncate font-medium hover:underline"
      >
        {row.original.siteTitle}
      </Link>
    ),
  },
  {
    accessorKey: "key",
    header: "Key",
    cell: ({ row }) => (
      <span className="text-muted-foreground font-mono text-xs">{row.original.key}</span>
    ),
  },
  {
    accessorKey: "companyTitle",
    header: "Company",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original.companyTitle}</span>
    ),
  },
  {
    accessorKey: "siteUrl",
    header: "Site URL",
    cell: ({ row }) => (
      <span className="text-muted-foreground block max-w-[180px] truncate text-sm">
        {row.original.siteUrl ? row.original.siteUrl.replace(/^https?:\/\//, "") : "—"}
      </span>
    ),
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original.email || "—"}</span>
    ),
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original.phone || "—"}</span>
    ),
  },
  {
    accessorKey: "businessType",
    header: "Business Type",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original.businessType || "—"}</span>
    ),
  },
  {
    accessorKey: "foundedYear",
    header: "Founded",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original.foundedYear ?? "—"}</span>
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
    header: "Updated",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">
        <FormattedDate date={row.original.updatedAt} />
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
