"use client";

import { usePublishedGalleries } from "../hooks/useGallery";
import { GalleryCard } from "./GalleryCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Gallery } from "../types/gallery.types";

export function GallerySection() {
  const { data, isLoading, error } = usePublishedGalleries();

  return (
    <SectionEngine<Gallery>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter galleries by keyword..."
      renderCard={(item) => (
        <GalleryCard gallery={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
