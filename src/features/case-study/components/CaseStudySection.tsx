"use client";

import { useState, useMemo } from "react";
import { Search, Inbox } from "lucide-react";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Pagination } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import I18n from "@/shared/components/I18n";
import { usePublishedCaseStudies } from "../hooks/useCaseStudy";
import { CaseStudyCard } from "./CaseStudyCard";

export function CaseStudySection() {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 300);
  const [filterValue, setFilterValue] = useState<string>("All");
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const { data, isLoading, error } = usePublishedCaseStudies();

  const items = useMemo(() => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    const unwrapped = (data as any).data;
    return Array.isArray(unwrapped) ? unwrapped : unwrapped?.data || [];
  }, [data]);

  const filterOptions = useMemo(() => {
    const list = new Set<string>();
    items.forEach((item: any) => {
      const clientTitle = item.project?.client?.title;
      const industryTitle = item.project?.industry?.title;
      if (clientTitle) list.add(clientTitle);
      if (industryTitle) list.add(industryTitle);
    });
    return ["All", ...Array.from(list)];
  }, [items]);

  const filteredItems = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return items.filter((item: any) => {
      const itemClient = item.project?.client?.title || "";
      const itemIndustry = item.project?.industry?.title || "";
      const matchesFilter =
        filterValue === "All" || itemClient === filterValue || itemIndustry === filterValue;

      const searchStr =
        `${item.title || ""} ${item.slug || ""} ${item.shortDesc || ""} ${itemClient} ${itemIndustry}`.toLowerCase();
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
          className="border-border bg-card flex h-[380px] w-full shrink-0 animate-pulse flex-col justify-between rounded-xl border p-6 shadow-xs sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
        />
      )),
    []
  );

  if (isLoading) {
    return (
      <section className="bg-surface-elevated/50 w-full py-16">
        <div className="container-custom px-4 sm:px-6">
          <div className="flex w-full flex-wrap items-stretch justify-center gap-6">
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
            {/* 🎯 flex-wrap + justify-center: সারিতে কেস স্টাডি কার্ড কম থাকলে তা সেন্টারে এলাইন থাকবে */}
            <div className="flex w-full flex-wrap items-stretch justify-center gap-6">
              {visibleItems.map((item: any, index: number) => (
                <ScrollReveal
                  key={item.id || index}
                  delay={(index % 4) * 60}
                  className="flex w-full shrink-0 flex-col sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
                >
                  <CaseStudyCard
                    caseStudy={item}
                    variant="default"
                    size="md"
                    className="h-full w-full"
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
