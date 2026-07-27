"use client";

import { useState, useMemo } from "react";
import { Search, Inbox } from "lucide-react";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Pagination, Select } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";
import { enumLabel } from "@/shared/utils/enum-label";
import { usePublishedTeams } from "../hooks/useTeam";
import { TeamCard } from "./TeamCard";

export function TeamSection() {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 300);
  const [selectedType, setSelectedType] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const { data, isLoading, error } = usePublishedTeams({ limit: 100 });

  const teams = useMemo(() => {
    return [...(data?.data || [])].sort((a, b) => a.order - b.order);
  }, [data?.data]);

  const types = useMemo(() => Array.from(new Set(teams.map((team) => team.type))), [teams]);

  const filteredTeams = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    return teams.filter((team) => {
      const matchesType = !selectedType || team.type === selectedType;
      const matchesSearch =
        !query || `${team.title} ${team.shortDesc || ""}`.toLowerCase().includes(query);
      return matchesType && matchesSearch;
    });
  }, [teams, debouncedSearch, selectedType]);

  const totalPages = Math.max(1, Math.ceil(filteredTeams.length / pageSize));
  const currentPage = page > totalPages ? 1 : page;

  const visibleTeams = useMemo(
    () => filteredTeams.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [filteredTeams, currentPage]
  );

  const isLoadingSkeletons = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, idx) => (
        <div
          key={idx}
          className="border-border bg-card flex h-[260px] w-full shrink-0 animate-pulse flex-col justify-between rounded-xl border p-6 shadow-xs sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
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
            <span className="sr-only">
              <I18n>Filter by type</I18n>
            </span>
            <Select
              value={selectedType}
              onValueChange={(val) => {
                setSelectedType(val);
                setPage(1);
              }}
              options={[
                { label: "All team types", value: "" },
                ...types.map((t) => ({ label: enumLabel(t), value: t })),
              ]}
              placeholder="All team types"
            />
          </div>

          <div className="relative w-full shrink-0 sm:max-w-[260px]">
            <label htmlFor="team-search" className="sr-only">
              <I18n>Search teams</I18n>
            </label>
            <Search className="text-muted-foreground/70 pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2" />
            <input
              id="team-search"
              value={searchInput}
              onChange={(event) => {
                setSearchInput(event.target.value);
                setPage(1);
              }}
              placeholder="Filter by keyword..."
              className="border-border bg-surface-elevated/40 text-foreground shadow-3xs placeholder:text-muted-foreground/60 hover:border-border-strong focus:border-primary focus:bg-background focus:ring-primary/10 w-full rounded-full border py-2 pr-4 pl-10 text-xs font-medium transition-all focus:ring-4 focus:outline-hidden"
            />
          </div>
        </ScrollReveal>

        {filteredTeams.length > 0 ? (
          <>
            {/* 🎯 flex-wrap + justify-center: সারিতে টিম কার্ড কম থাকলে তা সেন্টারে অটো-এলাইন থাকবে */}
            <div className="flex w-full flex-wrap items-stretch justify-center gap-6">
              {visibleTeams.map((team, index) => (
                <ScrollReveal
                  key={team.id || index}
                  delay={(index % 4) * 60}
                  className="flex w-full shrink-0 flex-col sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
                >
                  <TeamCard
                    team={team}
                    variant="classic"
                    size="default"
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
                setSelectedType("");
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
