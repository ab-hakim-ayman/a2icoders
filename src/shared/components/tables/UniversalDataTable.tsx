"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import I18n from "@/shared/components/I18n";

interface UniversalDataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchKey?: string;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
}

export function UniversalDataTable<TData, TValue>({
  columns,
  data,
  searchKey,
  searchPlaceholder = "Search...",
  searchValue,
  onSearchChange,
}: UniversalDataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
  });

  React.useEffect(() => {
    if (searchKey) {
      setColumnFilters((prev) => {
        const filtered = prev.filter((f) => f.id !== searchKey);
        if (searchValue) {
          return [...filtered, { id: searchKey, value: searchValue }];
        }
        return filtered;
      });
    }
  }, [searchValue, searchKey]);

  return (
    <div className="w-full space-y-4">
      {/* 📊 প্রফেশনাল গ্লাস-কার্ড টেবিল কন্টেইনার */}
      <div className="border-border bg-card/40 w-full overflow-hidden rounded-xl border shadow-sm backdrop-blur-xs">
        <Table>
          {/* হেডার: বোল্ড, ক্লিন এবং হালকা ব্যাকগ্রাউন্ড শেড */}
          <TableHeader className="bg-muted/40 border-border border-b">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-none hover:bg-transparent">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="text-muted-foreground/80 h-11 px-4 align-middle text-xs font-bold tracking-wider uppercase"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          {/* টেবিল বডি: রিলাক্সড প্যাডিং এবং স্মুথ হোভার ট্রানজিশন */}
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-border data-[state=selected]:bg-muted/30 hover:bg-muted/30 border-b transition-colors last:border-b-0"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="text-foreground/90 px-4 py-3 align-middle text-sm font-normal tracking-tight"
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="text-muted-foreground/70 bg-muted/5 h-32 text-center text-sm font-medium"
                >
                  <I18n>No Results</I18n>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
