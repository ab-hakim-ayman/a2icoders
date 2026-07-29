import Link from "next/link";
import { ColumnConfig } from "@/shared/components/tables/data-table-engine.types";
import { SiteInfoRecord } from "../types/site-info.types";

export const siteInfoTableColumns: ColumnConfig<SiteInfoRecord>[] = [
  {
    key: "siteTitle",
    header: "Title",
    sortable: true,
    render: (item) => (
      <Link
        href={`/admin/site-info/${item.id}`}
        className="text-foreground block max-w-xs truncate font-medium hover:underline"
      >
        {item.siteTitle}
      </Link>
    ),
  },
  {
    key: "key",
    header: "Key",
    type: "text",
    sortable: true,
  },
  {
    key: "companyTitle",
    header: "Company",
    type: "text",
  },
  {
    key: "siteUrl",
    header: "Site URL",
    type: "link",
  },
  {
    key: "email",
    header: "Email",
    type: "text",
  },
  {
    key: "phone",
    header: "Phone",
    type: "text",
  },
  {
    key: "businessType",
    header: "Business Type",
    type: "text",
  },
  {
    key: "foundedYear",
    header: "Founded Year",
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
  {
    key: "createdBy",
    header: "Created By",
    render: (item) => {
      const actor = item.createdBy;
      return actor ? (
        <Link
          href={`/admin/users/${actor.id}`}
          className="text-primary hover:text-primary/80 text-xs font-semibold underline-offset-2 hover:underline"
        >
          {actor.name || actor.email}
        </Link>
      ) : (
        <span className="text-muted-foreground/40">—</span>
      );
    },
  },
  {
    key: "updatedBy",
    header: "Updated By",
    render: (item) => {
      const actor = item.updatedBy;
      return actor ? (
        <Link
          href={`/admin/users/${actor.id}`}
          className="text-primary hover:text-primary/80 text-xs font-semibold underline-offset-2 hover:underline"
        >
          {actor.name || actor.email}
        </Link>
      ) : (
        <span className="text-muted-foreground/40">—</span>
      );
    },
  },
];
