"use client";

import { useState, useMemo } from "react";
import { Search, Inbox } from "lucide-react";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Pagination } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import I18n from "@/shared/components/I18n";
import { usePublishedTechnologies } from "../hooks/useTechnology";
import { TechnologyCard } from "./TechnologyCard";

export function TechnologySection() {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 300);
  const [filterValue, setFilterValue] = useState<string>("All");
  const [page, setPage] = useState(1);
  const pageSize = 24; // 💡 কমপ্যাক্ট টেকনোলজি কার্ডের জন্য ২৪টি আইটেম সবচেয়ে পারফেক্ট

  const { data, isLoading, error } = usePublishedTechnologies(undefined);

  const items = useMemo(() => {
    if (!data) return [];
    return Array.isArray(data) ? data : (data as any).data || [];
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

  // 🎯 স্কেলিটনের সাইজ ও হাইট CVA technologyCard (md size) এর সমপরিমাণ রাখা হয়েছে
  const isLoadingSkeletons = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, idx) => (
        <div
          key={idx}
          className="border-border bg-card/60 flex h-[120px] w-full max-w-[180px] sm:max-w-[200px] animate-pulse rounded-xl border p-6 shadow-xs"
        />
      )),
    []
  );

  if (isLoading) {
    return (
      <section className="bg-surface-elevated/50 w-full py-16">
        <div className="container-custom px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-5 items-stretch w-full">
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
          <div className="border-destructive/40 bg-destructive/5 text-destructive rounded-xl border p-6 text-center text-sm font-medium">
            <I18n>Error loading items</I18n>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-surface-elevated/50 w-full py-16">
      <div className="container-custom px-4 sm:px-6">
        <ScrollReveal className="mb-6 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-[200px]">
            <Select
              value={filterValue}
              onValueChange={(val: string | null) => {
                if (val !== null) {
                  setFilterValue(val);
                  setPage(1);
                }
              }}
              options={filterOptions.map((option) => ({
                label: option === "All" ? "All Categories" : option,
                value: option,
              }))}
              placeholder="Select category"
            />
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

        {filteredItems.length > 0 ? (
          <>
            {/* 🎯 flex-wrap + justify-center: কার্ডের সংখ্যা কম হলে তা রো-এর সেন্টারে থাকবে */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-5 items-stretch w-full">
              {visibleItems.map((item: any, index: number) => (
                <ScrollReveal
                  key={item.id || index}
                  delay={(index % 6) * 40}
                  className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.85rem)] md:w-[calc(25%-0.95rem)] lg:w-[calc(20%-1rem)] xl:w-[calc(16.666%-1.05rem)] max-w-[180px] sm:max-w-[200px] flex shrink-0"
                >
                  {/* 🎯 CVA Component কলিং (প্রয়োজন মতো variant="gradient" বা size="md" পরিবর্তন করতে পারবেন) */}
                  <TechnologyCard
                    technology={item}
                    variant="default"
                    size="md"
                    className="w-full h-full"
                  />
                </ScrollReveal>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-12 flex justify-center">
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
                setFilterValue("All");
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