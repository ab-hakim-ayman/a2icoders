"use client";

import { Search, Building2 } from "lucide-react";
import { useMemo, useState } from "react";

import { Pagination, Select } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { TeamCard } from "./TeamCard";
import I18n from "@/shared/components/I18n";
import { usePublishedTeams } from "../hooks/useTeam";

export function TeamSection() {
  const { data, isLoading, error } = usePublishedTeams({ limit: 100 });

  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [page, setPage] = useState(1);

  const teams = useMemo(() => {
    return [...(data?.data || [])].sort((a, b) => a.order - b.order);
  }, [data?.data]);

  const types = useMemo(() => Array.from(new Set(teams.map((team) => team.type))), [teams]);

  const filteredTeams = useMemo(() => {
    const query = search.trim().toLowerCase();
    return teams.filter((team) => {
      const matchesType = !selectedType || team.type === selectedType;
      const matchesSearch =
        !query || `${team.title} ${team.shortDesc || ""}`.toLowerCase().includes(query);
      return matchesType && matchesSearch;
    });
  }, [teams, search, selectedType]);

  const pageSize = 12;
  const totalPages = Math.max(1, Math.ceil(filteredTeams.length / pageSize));
  const visibleTeams = useMemo(
    () => filteredTeams.slice((page - 1) * pageSize, page * pageSize),
    [filteredTeams, page]
  );
  if (isLoading) {
    return (
      <div className="container-custom py-10">
        <div className="border-border bg-surface-elevated text-muted-foreground rounded-none sm:rounded-xl border px-4 py-3 text-sm">
          <>
            <I18n>Loading teams...</I18n>
          </>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-custom py-10">
        <div className="border-danger-border bg-danger-surface text-danger-text rounded-none sm:rounded-xl border p-6 text-sm">
          <>
            <I18n>Error loading teams</I18n>
          </>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="bg-card w-full py-10 sm:py-12 xl:py-16 3xl:py-24 5xl:py-36">
        <div className="container-custom">
          <ScrollReveal className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:max-w-[360px]">
              <label htmlFor="team-search" className="sr-only">
                <I18n>Search teams</I18n>
              </label>
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2" />
              <input
                id="team-search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search teams..."
                className="border-border bg-background text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 h-12 w-full rounded-none border py-3 pr-4 pl-11 text-sm shadow-sm transition-all focus:ring-4 focus:outline-hidden sm:rounded-full"
              />
            </div>

            <div className="w-full sm:max-w-[230px]">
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
                  ...types.map((t) => ({ label: " ", value: t })),
                ]}
                placeholder="All team types"
              />
            </div>
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-8">
            {visibleTeams.map((team, index) => (
              <ScrollReveal key={team.id} delay={(index % 4) * 90} className="h-full">
                <TeamCard team={team} />
              </ScrollReveal>
            ))}

            {visibleTeams.length === 0 && (
              <div className="border-border bg-card col-span-full rounded-none border p-12 text-center shadow-sm sm:rounded-lg">
                <span className="bg-surface-elevated text-muted-foreground mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-none sm:rounded-xl">
                  <Building2 className="h-7 w-7" />
                </span>
                <p className="text-muted-foreground text-sm">
                  <>
                    <I18n>No teams found.</I18n>
                  </>
                </p>
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex justify-center">
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
