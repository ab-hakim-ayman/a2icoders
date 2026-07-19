const fs = require("fs");
const path = require("path");

const configs = [
  { file: 'src/features/achievement/components/AchievementSection.tsx', hook: 'usePublishedAchievements', card: 'AchievementCard', propName: 'achievement', importCardPath: './AchievementCard', hookImportPath: '../hooks/useAchievement', hookArg: '{ limit }', searchFields: 'item.title || item.issuer || item.shortDesc || ""' },
  { file: 'src/features/blog/components/BlogSection.tsx', hook: 'usePublishedBlogs', card: 'BlogCard', propName: 'blog', importCardPath: './BlogCard', hookImportPath: '../hooks/useBlog', hookArg: '{ limit }', searchFields: 'item.title || item.slug || item.excerpt || ""' },
  { file: 'src/features/case-study/components/CaseStudySection.tsx', hook: 'usePublishedCaseStudies', card: 'CaseStudyCard', propName: 'caseStudy', importCardPath: './CaseStudyCard', hookImportPath: '../hooks/useCaseStudy', hookArg: '{ limit }', searchFields: 'item.title || item.slug || item.shortDesc || ""' },
  { file: 'src/features/category/components/CategorySection.tsx', hook: 'usePublishedCategories', card: 'CategoryCard', propName: 'category', importCardPath: './CategoryCard', hookImportPath: '../hooks/useCategory', hookArg: 'limit', searchFields: 'item.title || item.slug || item.shortDesc || ""' },
  { file: 'src/features/event/components/EventSection.tsx', hook: 'usePublishedEvents', card: 'EventCard', propName: 'event', importCardPath: './EventCard', hookImportPath: '../hooks/useEvent', hookArg: '{ limit }', searchFields: 'item.title || item.slug || item.shortDesc || item.location || ""' },
  { file: 'src/features/gallery/components/GallerySection.tsx', hook: 'usePublishedGalleries', card: 'GalleryCard', propName: 'gallery', importCardPath: './GalleryCard', hookImportPath: '../hooks/useGallery', hookArg: '{ limit }', searchFields: 'item.title || item.slug || item.shortDesc || ""' },
  { file: 'src/features/partner/components/PartnerSection.tsx', hook: 'usePublishedPartners', card: 'PartnerCard', propName: 'partner', importCardPath: './PartnerCard', hookImportPath: '../hooks/usePartner', hookArg: '{ limit }', searchFields: 'item.title || item.shortDesc || item.website || ""' },
  { file: 'src/features/project/components/ProjectSection.tsx', hook: 'usePublishedProjects', card: 'ProjectCard', propName: 'project', importCardPath: './ProjectCard', hookImportPath: '../hooks/useProject', hookArg: '{ limit }', searchFields: 'item.title || item.slug || item.shortDesc || ""' },
  { file: 'src/features/quote/components/QuoteSection.tsx', hook: 'usePublishedQuotes', card: 'QuoteCard', propName: 'quote', importCardPath: './QuoteCard', hookImportPath: '../hooks/useQuote', hookArg: '', searchFields: 'item.title || item.quote || item.authorName || item.authorCompany || ""' },
  { file: 'src/features/service/components/ServiceSection.tsx', hook: 'usePublishedServices', card: 'ServiceCard', propName: 'service', importCardPath: './ServiceCard', hookImportPath: '../hooks/useService', hookArg: '{ limit }', searchFields: 'item.title || item.slug || item.shortDesc || ""' },
  { file: 'src/features/skill/components/SkillSection.tsx', hook: 'usePublishedSkills', card: 'SkillCard', propName: 'skill', importCardPath: './SkillCard', hookImportPath: '../hooks/useSkill', hookArg: 'undefined, limit', searchFields: 'item.title || item.shortDesc || ""' },
  { file: 'src/features/specialization/components/SpecializationSection.tsx', hook: 'usePublishedSpecializations', card: 'SpecializationCard', propName: 'specialization', importCardPath: './SpecializationCard', hookImportPath: '../hooks/useSpecialization', hookArg: '', searchFields: 'item.title || item.slug || item.shortDesc || ""' },
  { file: 'src/features/tag/components/TagSection.tsx', hook: 'usePublishedTags', card: 'TagCard', propName: 'tag', importCardPath: './TagCard', hookImportPath: '../hooks/useTag', hookArg: 'limit', searchFields: 'item.title || item.slug || item.shortDesc || ""' },
  { file: 'src/features/team-member/components/TeamMemberSection.tsx', hook: 'usePublishedTeamMembers', card: 'TeamMemberCard', propName: 'member', importCardPath: './TeamMemberCard', hookImportPath: '../hooks/useTeamMember', hookArg: '{ limit }', searchFields: 'item.user?.name || item.role || ""' },
  { file: 'src/features/technology/components/TechnologySection.tsx', hook: 'usePublishedTechnologies', card: 'TechnologyCard', propName: 'technology', importCardPath: './TechnologyCard', hookImportPath: '../hooks/useTechnology', hookArg: 'undefined, limit', searchFields: 'item.title || item.shortDesc || ""' },
  { file: 'src/features/testimonial/components/TestimonialSection.tsx', hook: 'usePublishedTestimonials', card: 'TestimonialCard', propName: 'testimonial', importCardPath: './TestimonialCard', hookImportPath: '../hooks/useTestimonial', hookArg: 'undefined, limit', searchFields: 'item.message || item.authorName || item.authorPosition || ""' }
];

function generateSectionContent(config) {
  const sectionName = config.file.split('/').pop().replace('.tsx', '');
  
  return `"use client";

import { useState, useMemo } from "react";
import { Search, Inbox } from "lucide-react";
import { Pagination } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";
import { ${config.hook} } from "${config.hookImportPath}";
import { ${config.card} } from "${config.importCardPath}";

export function ${sectionName}() {
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const { data, isLoading, error } = ${config.hook}(${config.hookArg === '{ limit }' ? '' : config.hookArg.replace(', limit', '')});

  const items = useMemo(() => {
    if (!data) return [];
    return Array.isArray(data) ? data : (data as any).data || [];
  }, [data]);

  const filteredItems = useMemo(() => {
    const query = searchInput.trim().toLowerCase();
    if (!query) return items;

    return items.filter((item: any) => {
      const searchStr = (${config.searchFields}).toLowerCase();
      return searchStr.includes(query);
    });
  }, [items, searchInput]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const currentPage = page > totalPages ? 1 : page;

  const visibleItems = useMemo(() => {
    return filteredItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  }, [filteredItems, currentPage]);

  const isLoadingSkeletons = useMemo(() =>
    Array.from({ length: 8 }).map((_, idx) => (
      <div
        key={idx}
        className="border-border bg-card flex h-[320px] animate-pulse flex-col justify-between border p-5 sm:rounded-lg"
      />
    )),
    []
  );

  if (isLoading) {
    return (
      <section className="bg-surface-elevated/50 w-full py-16">
        <div className="container-custom px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8">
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
          <div className="border-destructive/40 bg-destructive/5 text-destructive border p-6 text-center text-sm font-medium sm:rounded-xl">
            <I18n>Error loading items</I18n>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-surface-elevated/50 w-full py-16">
      <div className="container-custom px-4 sm:px-6">
        <ScrollReveal className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-[360px]">
            <label htmlFor="search" className="sr-only">
              <I18n>Search</I18n>
            </label>
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2" />
            <input
              id="search"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setPage(1);
              }}
              placeholder="Search..."
              className="border-border bg-background text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 h-12 w-full rounded-full border py-3 pr-4 pl-11 text-sm shadow-sm transition-all focus:ring-4 focus:outline-hidden"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground text-xs font-semibold">
              {filteredItems.length} <I18n>items</I18n>
            </span>
          </div>
        </ScrollReveal>

        {filteredItems.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8">
              {visibleItems.map((item: any, index: number) => (
                <ScrollReveal key={item.id || index} delay={(index % 4) * 60} className="h-full">
                  <${config.card} ${config.propName}={item} />
                </ScrollReveal>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="border-border mt-12 flex justify-center border-t pt-8">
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
          <ScrollReveal className="border-border bg-card mx-auto flex max-w-sm flex-col items-center justify-center border border-dashed px-6 py-16 text-center shadow-sm rounded-xl">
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
`;
}

for (const config of configs) {
  const filePath = path.join("/home/mohammad-abdul-hakim/Desktop/vibe_coding/a2icoders", config.file);
  if (fs.existsSync(filePath)) {
    console.log("Writing to", filePath);
    fs.writeFileSync(filePath, generateSectionContent(config));
  } else {
    console.error("File not found:", filePath);
  }
}
