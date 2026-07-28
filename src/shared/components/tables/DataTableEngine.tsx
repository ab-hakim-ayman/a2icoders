"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
    Search,
    ArrowUpDown,
    MoreHorizontal,
    Eye,
    Pencil,
    Trash2,
    ExternalLink,
    Calendar,
    Download,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import I18n from "@/shared/components/I18n";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ColumnConfig, DataTableEngineProps } from "./data-table-engine.types";

export function DataTableEngine<TData extends Record<string, any>>({
    data,
    columns: columnConfigs,
    searchKey,
    searchPlaceholder = "Filter records...",
    filters = [],
    onView,
    onEdit,
    onDelete,
    bulkActions = [],
    pageCount = 1,
    currentPage = 1,
    onPageChange,
    isLoading = false,
    headerActions,
    enableExport = true,
}: DataTableEngineProps<TData>) {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [rowSelection, setRowSelection] = useState({});
    const [searchValue, setSearchValue] = useState("");
    const [filterValues, setFilterValues] = useState<Record<string, string>>({});

    const getNestedValue = (obj: any, path: string) => {
        if (!path) return undefined;
        return path.split(".").reduce((acc, part) => acc && acc[part], obj);
    };

    const tableColumns = useMemo<ColumnDef<TData, any>[]>(() => {
        const cols: ColumnDef<TData, any>[] = [];

        // 1. Checkbox Fix
        cols.push({
            id: "select",
            header: ({ table }) => (
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() || table.getIsSomePageRowsSelected()
                    }
                    onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                    aria-label="Select all"
                    className="border-border rounded-md"
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                    className="border-border rounded-md"
                />
            ),
            enableSorting: false,
            enableHiding: false,
        });

        // 2. Dynamic Columns
        columnConfigs.forEach((col) => {
            cols.push({
                accessorKey: col.key,
                header: ({ column }) => {
                    if (col.sortable) {
                        return (
                            <Button
                                variant="ghost"
                                size="sm"
                                className="-ml-3 h-8 text-xs font-bold uppercase tracking-wider text-muted-foreground/80 hover:bg-transparent"
                                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                            >
                                <I18n>{col.header}</I18n>
                                <ArrowUpDown className="ml-1.5 h-3 w-3" />
                            </Button>
                        );
                    }
                    return (
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground/80">
                            <I18n>{col.header}</I18n>
                        </span>
                    );
                },
                cell: ({ row }) => {
                    const item = row.original;
                    const val = getNestedValue(item, col.key);

                    if (col.render) return col.render(item);

                    switch (col.type) {
                        case "status":
                        case "badge":
                            return val ? (
                                <Badge
                                    variant={
                                        val === "PUBLISHED" || val === "ACTIVE" ? "default" : "secondary"
                                    }
                                    className="rounded-md text-[10px] font-bold uppercase tracking-wider"
                                >
                                    {String(val)}
                                </Badge>
                            ) : (
                                <span className="text-muted-foreground/40">—</span>
                            );

                        case "boolean":
                            return (
                                <Badge
                                    variant={val ? "default" : "outline"}
                                    className="rounded-md text-[10px] font-bold uppercase tracking-wider"
                                >
                                    {val ? "Yes" : "No"}
                                </Badge>
                            );

                        case "image":
                            return val ? (
                                <div className="bg-muted/20 border-border relative h-8 w-8 overflow-hidden rounded-lg border">
                                    <Image src={String(val)} alt="" fill unoptimized className="object-cover" />
                                </div>
                            ) : (
                                <span className="text-muted-foreground/40">—</span>
                            );

                        case "date":
                        case "datetime":
                            return val ? (
                                <span className="text-foreground/80 font-mono text-xs inline-flex items-center gap-1">
                                    <Calendar className="h-3 w-3 text-muted-foreground" />
                                    {new Date(val).toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                    })}
                                </span>
                            ) : (
                                <span className="text-muted-foreground/40">—</span>
                            );

                        case "link":
                            return val ? (
                                <a
                                    href={String(val)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-primary hover:underline font-mono text-xs inline-flex items-center gap-1 truncate max-w-[150px]"
                                >
                                    {String(val)}
                                    <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                                </a>
                            ) : (
                                <span className="text-muted-foreground/40">—</span>
                            );

                        case "relation": {
                            const relItems = Array.isArray(val) ? val : val ? [val] : [];
                            return relItems.length > 0 ? (
                                <div className="flex flex-wrap gap-1">
                                    {relItems.map((r: any, idx: number) => (
                                        <Link key={idx} href={`/admin/${col.hrefPrefix || "items"}/${r.id}`}>
                                            <Badge
                                                variant="outline"
                                                className="hover:border-primary/50 text-[11px] transition-colors cursor-pointer rounded-md font-medium"
                                            >
                                                {r.title || r.name}
                                            </Badge>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <span className="text-muted-foreground/40">—</span>
                            );
                        }

                        default:
                            return (
                                <span className="text-foreground/90 max-w-[220px] truncate block text-sm font-medium">
                                    {val ?? <span className="text-muted-foreground/40">—</span>}
                                </span>
                            );
                    }
                },
            });
        });

        // 3. Dropdown Menu Fix (Removed asChild)
        if (onView || onEdit || onDelete) {
            cols.push({
                id: "actions",
                header: () => <span className="sr-only">Actions</span>,
                cell: ({ row }) => {
                    const item = row.original;
                    return (
                        <div className="flex justify-end">
                            <DropdownMenu>
                                <DropdownMenuTrigger className="hover:bg-muted border-border flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border bg-transparent p-0 transition-all">
                                    <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="end"
                                    className="border-border bg-popover/95 w-40 rounded-xl border p-1 shadow-md backdrop-blur-md"
                                >
                                    {onView && (
                                        <DropdownMenuItem
                                            onClick={() => onView(item)}
                                            className="cursor-pointer rounded-lg px-3 py-2 text-xs font-medium"
                                        >
                                            <Eye className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                                            <I18n>View Details</I18n>
                                        </DropdownMenuItem>
                                    )}
                                    {onEdit && (
                                        <DropdownMenuItem
                                            onClick={() => onEdit(item)}
                                            className="cursor-pointer rounded-lg px-3 py-2 text-xs font-medium"
                                        >
                                            <Pencil className="mr-2 h-3.5 w-3.5 text-emerald-500" />
                                            <I18n>Edit</I18n>
                                        </DropdownMenuItem>
                                    )}
                                    {onDelete && (
                                        <DropdownMenuItem
                                            onClick={() => onDelete(item)}
                                            className="text-destructive focus:bg-destructive/10 cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold"
                                        >
                                            <Trash2 className="mr-2 h-3.5 w-3.5" />
                                            <I18n>Delete</I18n>
                                        </DropdownMenuItem>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    );
                },
            });
        }

        return cols;
    }, [columnConfigs, onView, onEdit, onDelete]);

    const filteredData = useMemo(() => {
        return data.filter((item) => {
            if (searchKey && searchValue.trim() !== "") {
                const itemVal = String(getNestedValue(item, searchKey) || "").toLowerCase();
                if (!itemVal.includes(searchValue.toLowerCase().trim())) {
                    return false;
                }
            }

            for (const [key, filterVal] of Object.entries(filterValues)) {
                if (filterVal) {
                    const itemVal = String(getNestedValue(item, key) || "");
                    if (itemVal !== filterVal) return false;
                }
            }

            return true;
        });
    }, [data, searchKey, searchValue, filterValues]);

    const table = useReactTable({
        data: filteredData,
        columns: tableColumns,
        state: {
            sorting,
            columnFilters,
            rowSelection,
        },
        enableRowSelection: true,
        onRowSelectionChange: setRowSelection,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    });

    const selectedRows = table
        .getSelectedRowModel()
        .rows.map((r) => r.original);

    const handleExportCSV = () => {
        if (!filteredData.length) return;
        const headers = columnConfigs.map((c) => c.header).join(",");
        const rows = filteredData.map((row) =>
            columnConfigs
                .map((c) => `"${getNestedValue(row, c.key) ?? ""}"`)
                .join(",")
        );
        const csvContent =
            "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `export_${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="w-full space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 flex-wrap items-center gap-2">
                    {searchKey && (
                        <div className="relative w-full sm:w-64">
                            <Search className="text-muted-foreground/60 absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2" />
                            <Input
                                placeholder={searchPlaceholder}
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                                className="bg-background/50 border-border focus-visible:ring-ring/20 h-9 rounded-xl pl-9 text-xs transition-all focus-visible:ring-2"
                            />
                        </div>
                    )}

                    {/* 4. Filter State Fix */}
                    {filters.map((filter) => (
                        <div key={filter.key} className="w-36">
                            <Select
                                value={filterValues[filter.key] || "ALL"}
                                onValueChange={(val) =>
                                    setFilterValues((prev) => {
                                        const next = { ...prev };
                                        if (val === "ALL" || !val) {
                                            delete next[filter.key];
                                        } else {
                                            next[filter.key] = val;
                                        }
                                        return next;
                                    })
                                }
                            >
                                <SelectTrigger className="bg-background/50 border-border h-9 rounded-xl text-xs">
                                    <SelectValue placeholder={filter.placeholder} />
                                </SelectTrigger>
                                <SelectContent className="border-border bg-popover rounded-xl">
                                    <SelectItem value="ALL" className="text-xs">
                                        All {filter.placeholder}
                                    </SelectItem>
                                    {filter.options.map((opt) => (
                                        <SelectItem key={opt.value} value={opt.value} className="text-xs">
                                            {opt.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    {selectedRows.length > 0 && bulkActions.length > 0 && (
                        <div className="animate-in fade-in flex items-center gap-2 border-r border-border pr-2">
                            <span className="text-muted-foreground text-xs font-semibold">
                                {selectedRows.length} selected
                            </span>
                            {bulkActions.map((action, i) => (
                                <Button
                                    key={i}
                                    size="sm"
                                    variant={action.variant || "outline"}
                                    onClick={() => action.onClick(selectedRows)}
                                    className="h-8 rounded-lg px-3 text-xs"
                                >
                                    {action.icon && <span className="mr-1.5">{action.icon}</span>}
                                    <I18n>{action.label}</I18n>
                                </Button>
                            ))}
                        </div>
                    )}

                    {enableExport && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleExportCSV}
                            className="border-border h-9 rounded-xl px-3 text-xs"
                        >
                            <Download className="mr-1.5 h-3.5 w-3.5 text-muted-foreground" />
                            <I18n>Export</I18n>
                        </Button>
                    )}

                    {headerActions}
                </div>
            </div>

            <div className="border-border bg-card/60 w-full overflow-hidden rounded-xl border shadow-xs backdrop-blur-xs">
                <Table>
                    <TableHeader className="bg-muted/40 border-border border-b">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id} className="border-none hover:bg-transparent">
                                {headerGroup.headers.map((header) => (
                                    <TableHead
                                        key={header.id}
                                        className="h-10 px-4 align-middle text-xs font-bold uppercase tracking-wider text-muted-foreground"
                                    >
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell
                                    colSpan={tableColumns.length}
                                    className="h-32 text-center text-xs text-muted-foreground"
                                >
                                    <I18n>Loading data...</I18n>
                                </TableCell>
                            </TableRow>
                        ) : table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                    className="border-border hover:bg-muted/30 border-b transition-colors data-[state=selected]:bg-muted/40 last:border-b-0"
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell
                                            key={cell.id}
                                            className="px-4 py-3 align-middle text-sm tracking-tight text-foreground/90"
                                        >
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={tableColumns.length}
                                    className="bg-muted/5 h-32 text-center text-xs text-muted-foreground font-medium"
                                >
                                    <I18n>No results found.</I18n>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {pageCount > 1 && onPageChange && (
                <div className="flex items-center justify-between border-t border-border pt-3">
                    <div className="text-xs text-muted-foreground font-medium">
                        <I18n>Page</I18n>{" "}
                        <span className="text-foreground font-bold">{currentPage}</span>{" "}
                        <I18n>of</I18n> {pageCount}
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={currentPage <= 1}
                            onClick={() => onPageChange(currentPage - 1)}
                            className="border-border h-8 rounded-lg px-2.5 text-xs"
                        >
                            <ChevronLeft className="mr-1 h-3.5 w-3.5" />
                            <I18n>Prev</I18n>
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={currentPage >= pageCount}
                            onClick={() => onPageChange(currentPage + 1)}
                            className="border-border h-8 rounded-lg px-2.5 text-xs"
                        >
                            <I18n>Next</I18n>
                            <ChevronRight className="ml-1 h-3.5 w-3.5" />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}