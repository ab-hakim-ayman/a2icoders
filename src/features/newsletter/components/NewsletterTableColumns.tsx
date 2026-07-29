import { ColumnConfig } from "@/shared/components/tables/data-table-engine.types";
import { Newsletter } from "../types/newsletter.types";

export const newsletterTableColumns: ColumnConfig<Newsletter>[] = [
  {
    key: "email",
    header: "Email",
    type: "text",
    sortable: true,
  },
  {
    key: "status",
    header: "Status",
    render: (item) => {
      const status = item.status;
      if (status === "SUBSCRIBED") {
        return (
          <span className="bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
            Active
          </span>
        );
      }
      if (status === "ARCHIVED") {
        return (
          <span className="bg-muted/50 text-muted-foreground border-border inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
            Archived
          </span>
        );
      }
      return (
        <span className="bg-warning/10 text-warning border-warning/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
          Unsubscribed
        </span>
      );
    },
  },
  {
    key: "subscribedAt",
    header: "Subscribed",
    type: "datetime",
    sortable: true,
  },
  {
    key: "unsubscribedAt",
    header: "Unsubscribed",
    type: "datetime",
  },
  {
    key: "createdAt",
    header: "Created At",
    type: "datetime",
    sortable: true,
  },
];
