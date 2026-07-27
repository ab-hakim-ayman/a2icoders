"use client";

import { useState, useMemo } from "react";
import { Search, Inbox } from "lucide-react";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Pagination } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";
import { usePublishedClients } from "../hooks/useClient";
import { ClientCard } from "./ClientCard";

export function ClientSection() {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 300);
  const [page, setPage] = useState(1);
  const pageSize = 20;

  // পুরো ক্লায়েন্ট লিস্ট নিয়ে আসার জন্য limit প্রপ পাস করার দরকার নেই
  const { data, isLoading, error } = usePublishedClients();

  // ১. ডাটা এক্সট্র্যাক্ট করার লজিক পরিষ্কার করা হলো
  const items = useMemo(() => {
    if (!data) return [];
    return Array.isArray(data) ? data : (data as any).data || [];
  }, [data]);

  // ২. অপ্রয়োজনীয়/ভুল ডিবাউন্স এবং useEffect রিমুভ করে সার্চ লজিক ক্লিন করা হলো
  const filteredItems = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    if (!query) return items;

    return items.filter((item: any) => {
      // EXACT PRISMA FIELDS: title, slug, shortDesc, website
      const searchStr =
        `${item.title || ""} ${item.slug || ""} ${item.shortDesc || ""} ${item.website || ""}`.toLowerCase();
      return searchStr.includes(query);
    });
  }, [items, debouncedSearch]);

  // সার্চ কুয়েরি চেঞ্জ হলে প্যাজিনেশন পেজ ১ এ সেট করার জন্য সরাসরি Calculation ব্যবহার করা বেস্ট
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));

  // সেফটি চেক: সার্চের কারণে যদি টোটাল পেজ সংখ্যা কারেন্ট পেজের চেয়ে কমে যায়
  const currentPage = page > totalPages ? 1 : page;

  const visibleItems = useMemo(() => {
    return filteredItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  }, [filteredItems, currentPage]);

  const isLoadingSkeletons = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, idx) => (
        <div
          key={idx}
          className="border-border bg-card flex h-[320px] w-full shrink-0 animate-pulse flex-col justify-between border p-6 sm:w-[calc(50%-12px)] sm:rounded-lg lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
        />
      )),
    []
  );

  if (isLoading) {
    return (
      <div className="container-custom px-4 py-16">
        <div className="flex w-full flex-wrap items-stretch justify-center gap-6">
          {isLoadingSkeletons}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-custom px-4 py-16">
        <div className="border-destructive/40 bg-destructive/5 text-destructive border p-6 text-center text-sm font-medium sm:rounded-xl">
          <I18n>Error loading items</I18n>
        </div>
      </div>
    );
  }

  return (
    <section className="bg-surface-elevated/50 w-full py-16">
      <div className="container-custom px-4 sm:px-6">
        {/* সার্চ বার সেকশন */}
        <ScrollReveal className="mb-10 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <div className="relative w-full shrink-0 sm:max-w-[360px]">
            <label htmlFor="search" className="sr-only">
              <I18n>Search</I18n>
            </label>
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2" />
            <input
              id="search"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setPage(1); // ইনপুট চেঞ্জের সাথেই পেজ ১ করে দেওয়া হলো (No useEffect needed)
              }}
              placeholder="Search clients..."
              className="border-border bg-background text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 h-12 w-full rounded-full border py-3 pr-4 pl-11 text-sm shadow-sm transition-all focus:ring-4 focus:outline-hidden"
            />
          </div>
        </ScrollReveal>

        {filteredItems.length > 0 ? (
          <>
            <div className="flex w-full flex-wrap items-stretch justify-center gap-6">
              {visibleItems.map((item: any, index: number) => (
                <ScrollReveal
                  key={item.id || index}
                  delay={(index % 4) * 60}
                  className="flex w-full shrink-0 flex-col sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
                >
                  <ClientCard client={item} className="h-full w-full" />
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
