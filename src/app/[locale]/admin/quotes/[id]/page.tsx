"use client";

import { useQuote, useDeleteQuote } from "@/features/quote";
import { StateScreen } from "@/shared/components";
import { DetailEngine } from "@/shared/components/details/DetailEngine";
import { DetailEngineConfig } from "@/shared/components/details/detail-engine.types";
import { useRouter } from "@/shared/i18n";
import { Quote } from "lucide-react";
import { useParams } from "next/navigation";

export default function ViewQuotePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, error } = useQuote(id);
  const deleteQuote = useDeleteQuote();

  if (isLoading) return <StateScreen state="loading" title="Loading quote details" compact />;
  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Quote not found" compact />;

  const quote = data.data;

  const handleDelete = async () => {
    if (confirm("Delete this quote permanently?")) {
      await deleteQuote.mutateAsync(id);
      router.push("/admin/quotes");
    }
  };

  const authorName = quote.authorProfile?.fullName || quote.authorName || "—";

  const config: DetailEngineConfig<typeof quote> = {
    titleKey: "title",
    subtitleKey: "authorCompany",
    statusKey: "status",
    isFeaturedKey: "isFeatured",
    headerIcon: Quote,
    eyebrow: "Quote Details",
    actions: {
      editHref: `/admin/quotes/${id}/edit`,
      backHref: "/admin/quotes",
      onDelete: handleDelete,
      isDeleting: deleteQuote.isPending,
    },
    mainSections: [
      {
        title: "Quote Presentation",
        fields: [
          {
            label: "Quote Content & Author",
            key: "quote",
            type: "custom",
            gridSpan: 12,
            render: (rec) => {
              const name = rec.authorProfile?.fullName || rec.authorName || "—";
              const designation = rec.authorProfile?.designation || rec.authorDesignation || "—";
              return (
                <div className="space-y-5">
                  <blockquote className="text-foreground/90 border-primary/30 border-l-4 pl-4 text-base leading-7 font-medium tracking-[-0.01em] italic">
                    &ldquo;{rec.quote}&rdquo;
                  </blockquote>

                  <div className="border-border flex items-center gap-3 border-t pt-4">
                    {rec.authorPhoto ? (
                      <img
                        src={rec.authorPhoto}
                        alt={name}
                        className="h-12 w-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold">
                        {name
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((n: string) => n[0]?.toUpperCase())
                          .join("")}
                      </div>
                    )}
                    <div>
                      <p className="text-foreground text-sm font-semibold">{name}</p>
                      <p className="text-muted-foreground text-xs">{designation}</p>
                    </div>
                  </div>
                </div>
              );
            },
          },
        ],
      },
      {
        title: "Overview",
        fields: [
          { label: "Author Name (Raw)", key: "authorName", type: "text", gridSpan: 6 },
          { label: "Designation (Raw)", key: "authorDesignation", type: "text", gridSpan: 6 },
          { label: "Company", key: "authorCompany", type: "text", gridSpan: 6 },
          { label: "Type", key: "type", type: "text", gridSpan: 6 },
          { label: "Display Order", key: "order", type: "text", gridSpan: 6 },
        ],
      },
    ],
    sidebarSections: [
      {
        title: "Activity & History",
        fields: [
          { label: "Published At", key: "publishedAt", type: "datetime", gridSpan: 12 },
          { label: "Archived At", key: "archivedAt", type: "datetime", gridSpan: 12 },
          { label: "Created At", key: "createdAt", type: "datetime", gridSpan: 12 },
          { label: "Updated At", key: "updatedAt", type: "datetime", gridSpan: 12 },
          {
            label: "Created By",
            key: "createdBy",
            type: "custom",
            gridSpan: 12,
            render: (rec) =>
              rec.createdBy?.name ||
              rec.createdBy?.email ||
              "—",
          },
          {
            label: "Updated By",
            key: "updatedBy",
            type: "custom",
            gridSpan: 12,
            render: (rec) =>
              rec.updatedBy?.name ||
              rec.updatedBy?.email ||
              "—",
          },
        ],
      },
    ],
    relatedSections: [
      {
        title: "Author Profile",
        hrefPrefix: "profiles",
        variant: "list",
        getRecords: (rec: any) =>
          rec.authorProfile
            ? [
                {
                  id: rec.authorProfile.id,
                  title: rec.authorProfile.fullName || rec.authorName,
                },
              ]
            : [],
      },
    ],
  };

  return <DetailEngine data={quote} config={config as any} />;
}
