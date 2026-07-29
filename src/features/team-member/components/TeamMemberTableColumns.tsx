import Link from "next/link";
import { ColumnConfig } from "@/shared/components/tables/data-table-engine.types";
import { TeamMember } from "../types/team-member.types";
import { enumLabel } from "@/shared/utils/enum-label";

export const teamMemberTableColumns: ColumnConfig<TeamMember>[] = [
  {
    key: "user",
    header: "User",
    render: (item) => {
      const user = item.user;
      const name = user.profile?.fullName || user.name || user.email;
      const designation = user.profile?.designation || user.profile?.headline;
      return (
        <Link href={`/admin/users/${user.id}`} className="flex items-center gap-3 hover:opacity-80">
          <div className="bg-primary/10 text-primary border-primary/20 flex h-9 w-9 shrink-0 items-center justify-center border text-xs font-bold sm:rounded-xl">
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
    key: "team",
    header: "Team",
    render: (item) => (
      <Link href={`/admin/teams/${item.team.id}`} className="text-primary text-sm hover:underline">
        {item.team.title}
      </Link>
    ),
  },
  {
    key: "role",
    header: "Role",
    type: "text",
  },
  {
    key: "userRole",
    header: "User Role",
    render: (item) => (
      <span className="text-foreground text-sm font-medium">{enumLabel(item.user.role)}</span>
    ),
  },
  {
    key: "userStatus",
    header: "User Status",
    render: (item) => {
      const status = item.user.status;
      const colorMap: Record<string, string> = {
        ACTIVE: "bg-success/10 text-success",
        INVITED: "bg-warning/10 text-warning",
        INACTIVE: "bg-muted text-muted-foreground",
        SUSPENDED: "bg-destructive/10 text-destructive",
      };
      return (
        <span
          className={`${colorMap[status] || "bg-muted text-muted-foreground"} inline-flex items-center rounded-full border-transparent px-3 py-0.5 text-xs font-semibold`}
        >
          {enumLabel(status)}
        </span>
      );
    },
  },
  {
    key: "isVisible",
    header: "Visible",
    type: "boolean",
  },
  {
    key: "order",
    header: "Order",
    type: "text",
  },
  {
    key: "createdAt",
    header: "Created At",
    type: "datetime",
    sortable: true,
  },
  {
    key: "updatedAt",
    header: "Updated At",
    type: "datetime",
    sortable: true,
  },
];
