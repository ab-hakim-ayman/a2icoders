"use client";

import { Edit, Trash2, MoreHorizontal, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import I18n from "@/shared/components/I18n";

interface RowActionDispatcherProps<TData> {
  row: TData;
  onEdit?: (data: TData) => void;
  onDelete?: (data: TData) => void;
  onView?: (data: TData) => void;
}

export function RowActionDispatcher<TData>({
  row,
  onEdit,
  onDelete,
  onView,
}: RowActionDispatcherProps<TData>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hover:border-border/60 hover:bg-muted/70 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-transparent p-0 transition-all duration-200 focus:outline-hidden">
        <span className="sr-only">
          <I18n>Open menu</I18n>
        </span>
        <MoreHorizontal className="h-4 w-4" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="border-border/80 bg-popover/95 w-48 rounded-xl border p-1 shadow-md backdrop-blur-md"
      >
        {}
        {onView && (
          <DropdownMenuItem
            onClick={() => onView(row)}
            className="text-foreground/90 hover:bg-muted/80 focus:bg-muted/80 flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm focus:outline-hidden"
          >
            <Eye className="text-muted-foreground h-4 w-4" />
            <>
              <I18n>View</I18n>
            </>
          </DropdownMenuItem>
        )}

        {onEdit && (
          <DropdownMenuItem
            onClick={() => onEdit(row)}
            className="text-foreground/90 hover:bg-muted/80 focus:bg-muted/80 flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm focus:outline-hidden"
          >
            <Edit className="text-success h-4 w-4" />
            <>
              <I18n>Edit</I18n>
            </>
          </DropdownMenuItem>
        )}

        {onDelete && (
          <DropdownMenuItem
            onClick={() => onDelete(row)}
            className="text-destructive hover:bg-destructive/10 focus:bg-destructive/10 focus:text-destructive flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium focus:outline-hidden"
          >
            <Trash2 className="h-4 w-4" />
            <>
              <I18n>Delete</I18n>
            </>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
