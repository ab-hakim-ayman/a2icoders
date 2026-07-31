"use client";

import { useMemo } from "react";
import { usePublishedQuotes } from "../hooks/useQuote";
import { QuoteCard } from "./QuoteCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { QuoteRecord } from "../types/quote.types";

export function QuoteSection() {
  const { data, isLoading, error } = usePublishedQuotes();

  const quotes = useMemo<QuoteRecord[]>(() => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    const res = data as any;
    return res.data?.data || res.data || [];
  }, [data]);

  const filters = useMemo(() => {
    const types = new Set<string>();
    const companies = new Set<string>();

    quotes.forEach((item) => {
      if (item.type) types.add(item.type);
      if (item.authorCompany) companies.add(item.authorCompany);
    });

    const configs = [];

    if (types.size > 0) {
      configs.push({
        key: "type",
        placeholder: "Type",
        options: Array.from(types).map((t) => ({ label: t.replace("_", " "), value: t })),
      });
    }

    if (companies.size > 0) {
      configs.push({
        key: "authorCompany",
        placeholder: "Company",
        options: Array.from(companies).map((c) => ({ label: c, value: c })),
      });
    }

    return configs;
  }, [quotes]);

  return (
    <SectionEngine<QuoteRecord>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter quotes by keyword..."
      searchFields={(item) => [
        item.title || "",
        item.quote,
        item.authorName,
        item.authorCompany || "",
        item.authorDesignation || "",
      ]}
      filters={filters}
      renderCard={(item) => (
        <QuoteCard quote={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
