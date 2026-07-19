"use client";

import { useState, useMemo } from "react";
import { Search, Inbox } from "lucide-react";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Pagination } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import I18n from "@/shared/components/I18n";
import { usePublishedProjects } from "../hooks/useProject";
import { ProjectCard } from "./ProjectCard";

export function ProjectSection() {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 300);
  const [filterValue, setFilterValue] = useState<string>("All");
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const { data, isLoading, error } = usePublishedProjects();

  const items = useMemo(() => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    const unwrapped = (data as any).data;
    return Array.isArray(unwrapped) ? unwrapped : unwrapped?.data || [];
  }, [data]);

  const filterOptions = useMemo(() => {
    const list = new Set<string>();
    items.forEach((item: any) => {
      item.categories?.forEach((cat: any) => {
        if (cat.title) list.add(cat.title);
      });
    });
    return ["All", ...Array.from(list)];
  }, [items]);

  const filteredItems = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return items.filter((item: any) => {
      // Filter check
      const matchesFilter =
        filterValue === "All" || item.categories?.some((cat: any) => cat.title === filterValue);

      // Search check
      const searchStr =
        `${item.title || ""} ${item.slug || ""} ${item.shortDesc || ""}`.toLowerCase();
      const matchesSearch = !query || searchStr.includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [items, debouncedSearch, filterValue]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const currentPage = page > totalPages ? 1 : page;

  const visibleItems = useMemo(() => {
    return filteredItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  }, [filteredItems, currentPage]);

  const isLoadingSkeletons = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, idx) => (
        <div
          key={idx}
          className="border-border bg-card flex h-[320px] animate-pulse flex-col justify-between border p-5 sm:rounded-lg"
        />
      )),
    []
  );

  if (isLoading) {
    return (
      <section className="bg-surface-elevated/50 w-full py-16">
        <div className="container-custom px-4 sm:px-6">
          <div className="3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {isLoadingSkeletons}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-surface-elevated/50 w-full py-16">
        <div className="container-custom px-4 sm:px-6">
          <div className="border-destructive/40 bg-destructive/5 text-destructive border p-6 text-center text-sm font-medium sm:rounded-xl">
            <I18n>Error loading items</I18n>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-surface-elevated/50 w-full py-16">
      <div className="container-custom px-4 sm:px-6">
        <ScrollReveal className="border-border/40 mb-10 flex w-full flex-col gap-3 border-b pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-[200px]">
            {/* 🛠️ ফিক্সড: string | null টাইপ মিসম্যাচ এরর দূর করতে কন্ডিশনাল নাল চেক যোগ করা হলো */}
            <Select
              value={filterValue}
              onValueChange={(val: string | null) => {
                if (val !== null) {
                  setFilterValue(val);
                  setPage(1);
                }
              }}
            >
              <SelectTrigger className="border-border bg-surface-elevated/40 text-foreground shadow-3xs hover:border-border-strong focus:bg-background focus:ring-primary/10 w-full rounded-full border px-4 py-2 text-xs font-bold transition-all focus:ring-4 focus:outline-hidden">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="bg-popover/95 border-border z-50 w-full min-w-[200px] rounded-xl border p-1 shadow-lg backdrop-blur-md">
                {filterOptions.map((option) => (
                  <SelectItem
                    key={option}
                    value={option}
                    className="text-muted-foreground data-highlighted:bg-primary data-highlighted:text-primary-foreground data-selected:bg-primary/10 data-selected:text-primary cursor-pointer rounded-lg px-3 py-2 font-sans text-xs font-semibold outline-hidden transition-colors"
                  >
                    {option === "All" ? "All Categories" : option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="relative w-full shrink-0 sm:max-w-[260px]">
            <Search className="text-muted-foreground/70 pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2" />
            <input
              id="search"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setPage(1);
              }}
              placeholder="Filter by keyword..."
              className="border-border bg-surface-elevated/40 text-foreground shadow-3xs placeholder:text-muted-foreground/60 hover:border-border-strong focus:border-primary focus:bg-background focus:ring-primary/10 w-full rounded-full border py-2 pr-4 pl-10 text-xs font-medium transition-all focus:ring-4 focus:outline-hidden"
            />
          </div>
        </ScrollReveal>

        <div className="mb-6 flex items-center gap-3">
          <span className="text-muted-foreground text-xs font-semibold">
            {filteredItems.length} <I18n>items</I18n>
          </span>
        </div>

        {filteredItems.length > 0 ? (
          <>
            <div className="3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleItems.map((item: any, index: number) => (
                <ScrollReveal key={item.id || index} delay={(index % 4) * 60} className="h-full">
                  <ProjectCard project={item} />
                </ScrollReveal>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="border-border mt-12 flex justify-center border-t pt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setPage}
                  variant="classic"
                />
              </div>
            )}
          </>
        ) : (
          <ScrollReveal className="border-border bg-card mx-auto flex max-w-sm flex-col items-center justify-center rounded-xl border border-dashed px-6 py-16 text-center shadow-sm">
            <span className="text-muted-foreground mb-4 flex h-10 w-10 items-center justify-center">
              <Inbox className="h-6 w-6" />
            </span>
            <h3 className="text-foreground text-sm font-bold">
              <I18n>No items found</I18n>
            </h3>
            <p className="text-muted-foreground mt-1 max-w-xs text-xs leading-relaxed">
              <I18n>Try adjusting your search.</I18n>
            </p>
            <Button
              onClick={() => {
                setSearchInput("");
                setPage(1);
              }}
              variant="outline"
              className="mt-5 h-8 cursor-pointer rounded-lg px-4 text-xs font-bold"
            >
              <I18n>Clear search</I18n>
            </Button>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
