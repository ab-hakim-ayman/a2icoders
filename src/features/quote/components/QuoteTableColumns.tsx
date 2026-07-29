import Link from "next/link";
import { ColumnConfig } from "@/shared/components/tables/data-table-engine.types";
import type { QuoteRecord } from "../types/quote.types";
import { enumLabel } from "@/shared/utils/enum-label";

export const quoteTableColumns: ColumnConfig<QuoteRecord>[] = [
  {
    key: "title",
    header: "Quote",
    sortable: true,
    render: (item) => (
      <Link
        href={`/admin/quotes/${item.id}`}
        className="text-foreground block max-w-xs truncate font-medium hover:underline"
      >
        {item.title || item.quote.substring(0, 80)}
      </Link>
    ),
  },
  {
    key: "author",
    header: "Author",
    sortable: true,
    render: (item) => {
      const name = item.authorProfile?.fullName || item.authorName || "—";
      const designation = item.authorProfile?.designation || item.authorDesignation || "";
      return (
        <div className="space-y-0.5">
          <span className="text-foreground text-sm font-medium">{name}</span>
          {designation && <div className="text-muted-foreground text-xs">{designation}</div>}
        </div>
      );
    },
  },
  {
    key: "type",
    header: "Type",
    render: (item) => (
      <span className="text-muted-foreground font-mono text-xs">{enumLabel(item.type)}</span>
    ),
  },
  {
    key: "order",
    header: "Order",
    type: "text",
  },
  {
    key: "isFeatured",
    header: "Featured",
    type: "boolean",
  },
  {
    key: "status",
    header: "Status",
    type: "status",
  },
  {
    key: "createdAt",
    header: "Created At",
    type: "datetime",
    sortable: true,
  },
  {
    key: "publishedAt",
    header: "Published At",
    type: "datetime",
    sortable: true,
  },
  {
    key: "archivedAt",
    header: "Archived At",
    type: "datetime",
  },
  {
    key: "createdBy",
    header: "Created By",
    render: (item) => {
      const user = item.createdBy;
      if (!user) return <span className="text-muted-foreground text-sm">—</span>;
      return (
        <Link
          href={`/admin/users/${user.id}`}
          className="text-muted-foreground hover:text-foreground text-sm hover:underline"
        >
          {user.name || user.email}
        </Link>
      );
    },
  },
  {
    key: "updatedBy",
    header: "Updated By",
    render: (item) => {
      const user = item.updatedBy;
      if (!user) return <span className="text-muted-foreground text-sm">—</span>;
      return (
        <Link
          href={`/admin/users/${user.id}`}
          className="text-muted-foreground hover:text-foreground text-sm hover:underline"
        >
          {user.name || user.email}
        </Link>
      );
    },
  },
];
