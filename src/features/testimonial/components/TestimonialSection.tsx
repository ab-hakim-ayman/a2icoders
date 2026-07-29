"use client";

import { usePublishedTestimonials } from "../hooks/useTestimonial";
import { TestimonialCard } from "./TestimonialCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Testimonial } from "../types/testimonial.types";

export function TestimonialSection() {
  const { data, isLoading, error } = usePublishedTestimonials(undefined);

  return (
    <SectionEngine<Testimonial>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter testimonials by keyword..."
      searchFields={(item) => [item.message, item.authorName, item.authorPosition || ""]}
      renderCard={(item) => (
        <TestimonialCard testimonial={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
