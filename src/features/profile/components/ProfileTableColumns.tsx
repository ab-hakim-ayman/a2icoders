import { ColumnDef } from "@tanstack/react-table";
import type { AdminProfileRecord } from "../types/profile.types";
import { Badge } from "@/components/ui/badge";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import Link from "next/link";

interface CreateProfileColumnsProps {
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  locale?: string;
}

export function createProfileColumns({
  onView,
  onEdit,
  locale = "en",
}: CreateProfileColumnsProps): ColumnDef<AdminProfileRecord>[] {
  return [
    {
      accessorKey: "fullName",
      header: "Full Name",
      cell: ({ row }) => (
        <Link
          href={`/${locale}/admin/profiles/${row.original.id}`}
          className="text-foreground block max-w-xs truncate font-medium hover:underline"
        >
          {row.original.fullName}
        </Link>
      ),
    },
    {
      accessorKey: "designation",
      header: "Designation",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.designation || "\u2014"}
        </span>
      ),
    },
    {
      id: "email",
      header: "Email",
      cell: ({ row }) => (
        <Link
          href={`/${locale}/admin/users/${row.original.user.id}`}
          className="text-muted-foreground hover:text-foreground text-sm hover:underline"
        >
          {row.original.user.email}
        </Link>
      ),
    },
    {
      accessorKey: "headline",
      header: "Headline",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[200px] truncate text-sm">
          {row.original.headline || "—"}
        </span>
      ),
    },
    {
      accessorKey: "bio",
      header: "Bio",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[250px] truncate text-sm">
          {row.original.bio || "—"}
        </span>
      ),
    },
    {
      accessorKey: "experienceYears",
      header: "Experience",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-sm">
          {row.original.experienceYears != null ? `${row.original.experienceYears}y` : "—"}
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
      accessorKey: "linkedinUrl",
      header: "LinkedIn",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[150px] truncate text-sm">
          {row.original.linkedinUrl ? row.original.linkedinUrl.replace(/^https?:\/\//, "") : "—"}
        </span>
      ),
    },
    {
      accessorKey: "portfolioUrl",
      header: "Portfolio",
      cell: ({ row }) => (
        <span className="text-muted-foreground block max-w-[150px] truncate text-sm">
          {row.original.portfolioUrl ? row.original.portfolioUrl.replace(/^https?:\/\//, "") : "—"}
        </span>
      ),
    },
    {
      accessorKey: "isPublic",
      header: "Is Public",
      cell: ({ row }) =>
        row.original.isPublic ? (
          <Badge className="bg-success/10 text-success border-success/20 rounded-full border px-3 py-0.5 text-xs font-semibold">
            <>
              <I18n>Public</I18n>
            </>
          </Badge>
        ) : (
          <Badge className="bg-warning/10 text-warning border-warning/20 rounded-full border px-3 py-0.5 text-xs font-semibold">
            <>
              <I18n>Private</I18n>
            </>
          </Badge>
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
      id: "actions",
      header: () => <div className="text-right">Actions</div>,
      cell: ({ row }) => (
        <div className="text-right">
          <RowActionDispatcher
            row={row.original}
            onView={() => onView(row.original.id)}
            onEdit={() => onEdit(row.original.id)}
          />
        </div>
      ),
    },
  ];
}
