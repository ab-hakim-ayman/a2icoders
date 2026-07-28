"use client";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { RowActionDispatcher } from "@/shared/components/tables/RowActionDispatcher";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Eye, MoreHorizontal, RefreshCcw, Trash2, XCircle } from "lucide-react";
import { Newsletter } from "../types/newsletter.types";

interface CreateNewsletterColumnsProps {
  onToggleActive: (id: string, status: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  locale?: string;
}

export const createNewsletterColumns = ({
  onToggleActive,
  onDelete,
  onView,
  locale = "en",
}: CreateNewsletterColumnsProps): ColumnDef<Newsletter>[] => [
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <span className="text-foreground font-medium">{row.original.email}</span>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;
      if (status === "SUBSCRIBED") {
        return (
          <span className="bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
            <I18n>Active Only</I18n>
          </span>
        );
      }
      if (status === "ARCHIVED") {
        return (
          <span className="bg-muted/50 text-muted-foreground border-border inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
            <I18n>Archived</I18n>
          </span>
        );
      }
      return (
        <span className="bg-warning/10 text-warning border-warning/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
          <I18n>Unsubscribed</I18n>
        </span>
      );
    },
  },
  {
    id: "subscribedAt",
    header: "Subscribed",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">
        <FormattedDate date={row.original.subscribedAt} />
      </span>
    ),
  },
  {
    id: "unsubscribedAt",
    header: "Unsubscribed",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">
        {row.original.unsubscribedAt ? <FormattedDate date={row.original.unsubscribedAt} /> : "—"}
      </span>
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
    id: "actions",
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row }) => {
      const isActive = row.original.status === "SUBSCRIBED";
      return (
        <div className="flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger className="hover:border-border hover:bg-muted/70 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-transparent p-0 transition-all duration-200 focus:outline-hidden">
              <span className="sr-only">
                <I18n>Open menu</I18n>
              </span>
              <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              className="border-border bg-popover/95 w-48 rounded-xl border p-1 shadow-md backdrop-blur-md"
            >
              <DropdownMenuItem
                onClick={() => onView(row.original.id)}
                className="text-foreground/90 hover:bg-muted/80 focus:bg-muted/80 flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm focus:outline-hidden"
              >
                <Eye className="text-muted-foreground h-4 w-4" />
                <span>
                  <I18n>View</I18n>
                </span>
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() =>
                  onToggleActive(row.original.id, isActive ? "UNSUBSCRIBED" : "SUBSCRIBED")
                }
                className="text-foreground/90 hover:bg-muted/80 focus:bg-muted/80 flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm focus:outline-hidden"
              >
                {isActive ? (
                  <>
                    <XCircle className="text-warning h-4 w-4" />
                    <span>
                      <I18n>Unsubscribe</I18n>
                    </span>
                  </>
                ) : (
                  <>
                    <RefreshCcw className="text-success h-4 w-4" />
                    <span>
                      <I18n>Reactivate</I18n>
                    </span>
                  </>
                )}
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => onDelete(row.original.id)}
                className="text-destructive hover:bg-destructive/10 focus:bg-destructive/10 focus:text-destructive flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium focus:outline-hidden"
              >
                <Trash2 className="h-4 w-4" />
                <span>
                  <I18n>Archive</I18n>
                </span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
];
