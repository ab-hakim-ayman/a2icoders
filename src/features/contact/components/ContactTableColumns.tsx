"use client";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Eye, MoreHorizontal, MailOpen, Mail, Trash2, Archive } from "lucide-react";
import { Contact } from "../types/contact.types";

interface CreateContactColumnsProps {
  onView: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleRead?: (id: string, isRead: boolean) => void;
  onArchive?: (id: string) => void;
  locale?: string;
}

export const createContactColumns = ({
  onView,
  onDelete,
  onToggleRead,
  onArchive,
  locale = "en",
}: CreateContactColumnsProps): ColumnDef<Contact>[] => [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => (
      <span className="text-foreground block max-w-xs truncate font-medium">
        {row.original.name}
      </span>
    ),
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => (
      <span className="text-muted-foreground font-mono text-xs">{row.original.email}</span>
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
    accessorKey: "subject",
    header: "Subject",
    cell: ({ row }) => (
      <span className="text-muted-foreground block max-w-xs truncate text-sm">
        {row.original.subject}
      </span>
    ),
  },
  {
    id: "service",
    header: "Service",
    cell: ({ row }) => {
      const service = row.original.service;
      return service ? (
        <Link
          href={`/${locale}/admin/services/${service.id}`}
          className="text-primary hover:text-primary/80 text-sm font-medium hover:underline"
        >
          {service.title}
        </Link>
      ) : (
        <span className="text-muted-foreground/40">—</span>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;

      if (status === "NEW") {
        return (
          <span className="bg-warning/10 text-warning border-warning/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wider uppercase">
            <I18n>Unread</I18n>
          </span>
        );
      }
      if (status === "REPLIED") {
        return (
          <span className="bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wider uppercase">
            <I18n>Replied</I18n>
          </span>
        );
      }
      if (status === "ARCHIVED") {
        return (
          <span className="bg-muted/50 text-muted-foreground border-border inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wider uppercase">
            <I18n>Archived</I18n>
          </span>
        );
      }
      return (
        <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wider uppercase">
          <I18n>Read</I18n>
        </span>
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
    cell: ({ row }) => {
      const isNew = row.original.status === "NEW";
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

              {onToggleRead && row.original.status !== "REPLIED" && (
                <DropdownMenuItem
                  onClick={() => onToggleRead(row.original.id, isNew)}
                  className="text-foreground/90 hover:bg-muted/80 focus:bg-muted/80 flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm focus:outline-hidden"
                >
                  {isNew ? (
                    <>
                      <MailOpen className="text-primary h-4 w-4" />
                      <span>
                        <I18n>Mark as Read</I18n>
                      </span>
                    </>
                  ) : (
                    <>
                      <Mail className="text-warning h-4 w-4" />
                      <span>
                        <I18n>Mark as Unread</I18n>
                      </span>
                    </>
                  )}
                </DropdownMenuItem>
              )}

              {onArchive && row.original.status !== "ARCHIVED" && (
                <DropdownMenuItem
                  onClick={() => onArchive(row.original.id)}
                  className="text-muted-foreground hover:bg-muted/80 focus:bg-muted/80 flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium focus:outline-hidden"
                >
                  <Archive className="h-4 w-4" />
                  <span>
                    <I18n>Archive</I18n>
                  </span>
                </DropdownMenuItem>
              )}

              <DropdownMenuItem
                onClick={() => onDelete(row.original.id)}
                className="text-destructive hover:bg-destructive/10 focus:bg-destructive/10 focus:text-destructive flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium focus:outline-hidden"
              >
                <Trash2 className="h-4 w-4" />
                <span>
                  <I18n>Delete</I18n>
                </span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
];
