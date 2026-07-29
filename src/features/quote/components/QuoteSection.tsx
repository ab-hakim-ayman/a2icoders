"use client";

import { usePublishedQuotes } from "../hooks/useQuote";
import { QuoteCard } from "./QuoteCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { QuoteRecord } from "../types/quote.types";

export function QuoteSection() {
  const { data, isLoading, error } = usePublishedQuotes();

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
      renderCard={(item) => (
        <QuoteCard quote={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
