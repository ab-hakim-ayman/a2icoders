import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { enumLabel } from "@/shared/utils/enum-label";
import { TeamMember } from "../types/team-member.types";

interface CreateTeamMemberColumnsProps {
  locale?: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createTeamMemberColumns = ({
  locale = "default",
  onEdit,
  onDelete,
  onView,
}: CreateTeamMemberColumnsProps): ColumnDef<TeamMember>[] => [
  {
    id: "name",
    header: "User",
    cell: ({ row }) => {
      const member = row.original;
      const user = member.user;
      const name = user.profile?.fullName || user.name || user.email;
      const designation = user.profile?.designation || user.profile?.headline;
      return (
        <Link
          href={`/${locale}/admin/users/${user.id}`}
          className="flex items-center gap-3 hover:opacity-80"
        >
          <div className="bg-primary/10 text-primary border-primary/20 flex h-9 w-9 shrink-0 items-center justify-center rounded-none border text-xs font-bold sm:rounded-xl">
            {name
              .split(/\s+/)
              .slice(0, 2)
              .map((s) => s[0]?.toUpperCase() ?? "")
              .join("") || "?"}
          </div>
          <div className="min-w-0">
            <span className="text-primary block max-w-[180px] truncate font-medium hover:underline">
              {name}
            </span>
            {designation && (
              <span className="text-muted-foreground block max-w-[180px] truncate text-xs">
                {designation}
              </span>
            )}
          </div>
        </Link>
      );
    },
  },
  {
    id: "team",
    header: "Team",
    cell: ({ row }) => (
      <Link
        href={`/${locale}/admin/teams/${row.original.team.id}`}
        className="text-primary text-sm hover:underline"
      >
        {row.original.team.title}
      </Link>
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm capitalize">
        {row.original.role.toLowerCase()}
      </span>
    ),
  },
  {
    id: "userRole",
    header: "User Role",
    cell: ({ row }) => (
      <span className="text-foreground text-sm font-medium">
        {enumLabel(row.original.user.role)}
      </span>
    ),
  },
  {
    id: "userStatus",
    header: "User Status",
    cell: ({ row }) => {
      const status = row.original.user.status;
      const colorMap: Record<string, string> = {
        ACTIVE: "bg-success/10 text-success",
        INVITED: "bg-warning/10 text-warning",
        INACTIVE: "bg-muted text-muted-foreground",
        SUSPENDED: "bg-destructive/10 text-destructive",
      };
      return (
        <Badge
          variant="secondary"
          className={`${colorMap[status] || "bg-muted text-muted-foreground"} rounded-full border-transparent px-3 py-0.5 text-xs font-semibold`}
        >
          {enumLabel(status)}
        </Badge>
      );
    },
  },
  {
    accessorKey: "isVisible",
    header: "Visible",
    cell: ({ row }) => {
      const isVisible = row.original.isVisible;
      return isVisible ? (
        <Badge
          variant="secondary"
          className="bg-success/10 text-success rounded-full border-transparent px-3 py-0.5 text-xs font-semibold"
        >
          <I18n>Visible</I18n>
        </Badge>
      ) : (
        <span className="text-muted-foreground/40 text-sm">—</span>
      );
    },
  },
  {
    accessorKey: "order",
    header: "Order",
    cell: ({ row }) => <span className="text-muted-foreground text-sm">{row.original.order}</span>,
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
          onDelete={() => onDelete(row.original.id)}
        />
      </div>
    ),
  },
];
