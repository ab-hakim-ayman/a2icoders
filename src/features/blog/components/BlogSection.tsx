"use client";

import { usePublishedBlogs } from "../hooks/useBlog";
import { BlogCard } from "./BlogCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Blog } from "../types/blog.types";

export function BlogSection() {
  const { data, isLoading, error } = usePublishedBlogs();

  return (
    <SectionEngine<Blog>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter blogs by keyword..."
      categoryKey="categories"
      renderCard={(blog) => (
        <BlogCard
          blog={blog}
          variant="classic"
          size="md"
          className="h-full w-full"
        />
      )}
    />
  );
}