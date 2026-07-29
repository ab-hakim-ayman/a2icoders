"use client";

import { usePublishedProjects } from "../hooks/useProject";
import { ProjectCard } from "./ProjectCard";
import { SectionEngine } from "@/shared/components/sections/SectionEngine";
import { Project } from "../types/project.types";

export function ProjectSection() {
  const { data, isLoading, error } = usePublishedProjects();

  return (
    <SectionEngine<Project>
      data={data}
      isLoading={isLoading}
      error={error}
      searchPlaceholder="Filter projects by keyword..."
      categoryKey="categories"
      renderCard={(item) => (
        <ProjectCard project={item} variant="classic" size="md" className="h-full w-full" />
      )}
    />
  );
}
