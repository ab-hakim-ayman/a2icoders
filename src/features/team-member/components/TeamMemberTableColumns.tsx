import { ColumnDef } from "@tanstack/react-table";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { TeamMember } from "../types/team-member.types";

interface CreateTeamMemberColumnsProps {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const createTeamMemberColumns = ({
  onEdit,
  onDelete,
  onView,
}: CreateTeamMemberColumnsProps): ColumnDef<TeamMember>[] => [
  {
    id: "name",
    header: "User Id",
    cell: ({ row }) => {
      const member = row.original;
      const name = member.user.profile?.fullName || member.user.name || member.user.email;
      const designation = member.user.profile?.designation || member.user.profile?.headline;
      return (
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary border-primary/20 flex h-9 w-9 shrink-0 items-center justify-center rounded-none sm:rounded-xl border text-xs font-bold">
            {name
              .split(/\s+/)
              .slice(0, 2)
              .map((s) => s[0]?.toUpperCase() ?? "")
              .join("") || "?"}
          </div>
          <div className="min-w-0">
            <span className="text-foreground block max-w-[180px] truncate font-medium">{name}</span>
            {designation && (
              <span className="text-muted-foreground block max-w-[180px] truncate text-xs">
                {designation}
              </span>
            )}
          </div>
        </div>
      );
    },
  },
  {
    id: "team",
    header: "Team Id",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">{row.original.team.title}</span>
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
    accessorKey: "isVisible",
    header: "Status",
    cell: ({ row }) => {
      const isVisible = row.original.isVisible;
      return isVisible ? (
        <Badge
          variant="secondary"
          className="bg-success/10 text-success rounded-full border-transparent px-2.5 py-0.5 text-xs font-semibold"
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
