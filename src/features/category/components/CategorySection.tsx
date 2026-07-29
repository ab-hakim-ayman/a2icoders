"use client";

import { usePublishedCategories } from "../hooks/useCategory";
import { CategoryCard } from "./CategoryCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Category } from "../types/category.types";

export function CategorySection() {
  const { data, isLoading, error } = usePublishedCategories();

  return (
    <SectionEngine<Category>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Search categories..."
      renderCard={(item) => <CategoryCard category={item} className="h-full w-full" />}
    />
  );
}
