"use client";

import { useMemo } from "react";
import { FormEngine } from "@/shared/components/forms/FormEngine";
import { FormEngineConfig } from "@/shared/components/forms/form-engine.types";
import { z } from "zod";
import type { AdminProfileRecord } from "@/features/profile";
import { QUOTE_TYPES } from "@/shared/types";
import type { QuotePayload } from "../types/quote.types";
import I18n from "@/shared/components/I18n";

interface QuoteFormProps {
  profiles: AdminProfileRecord[];
  initialData?: Partial<QuotePayload>;
  onSubmit: (data: QuotePayload) => Promise<void>;
  isSubmitting?: boolean;
  [key: string]: any;
}

export const QuoteFormSchema = z.object({
  title: z.string().nullable().optional(),
  quote: z.string().trim().min(20, "Quote must be at least 20 characters"),
  authorProfileId: z.string().min(1, "Select a registered company profile"),
  type: z.enum(["LEADERSHIP", "FOUNDER_MESSAGE", "VISION", "CULTURE", "GENERAL"]),
  order: z.coerce.number().int().min(0).default(0),
  isFeatured: z.boolean().default(false),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
});

type QuoteFormValues = z.infer<typeof QuoteFormSchema>;

export function QuoteForm({
  profiles,
  initialData,
  onSubmit,
  isSubmitting = false,
}: QuoteFormProps) {
  const getDisplayName = (profile: AdminProfileRecord) =>
    profile.fullName || profile.user.name || profile.user.email;

  const getDisplayDesignation = (profile: AdminProfileRecord) =>
    profile.designation || profile.headline || "Company profile";

  const getInitials = (profile: AdminProfileRecord) => {
    const source = getDisplayName(profile) || "P";
    return source
      .split(/\s+/)
      .slice(0, 2)
      .map((item) => item[0]?.toUpperCase() ?? "")
      .join("");
  };

  const profileOptions = useMemo(() => {
    return profiles.map((profile) => ({
      label: `${getDisplayName(profile)} · ${getDisplayDesignation(profile)} · ${profile.user.email}`,
      value: profile.id,
    }));
  }, [profiles]);

  const typeOptions = useMemo(() => {
    return QUOTE_TYPES.map((type) => ({ label: type, value: type }));
  }, []);

  const config: FormEngineConfig<QuoteFormValues> = {
    sections: [
      {
        title: "Basic Details",
        fields: [
          { name: "title", label: "Title", type: "text", gridSpan: 6 },
          { name: "type", label: "Type", type: "select", required: true, options: typeOptions, gridSpan: 6 },
          {
            name: "authorProfileId",
            label: "Author Profile",
            type: "select",
            required: true,
            options: profileOptions,
            placeholder: "Select a registered person",
            description: "Author name, designation, and photo are copied from the selected company profile.",
            gridSpan: 12,
          },
          {
            name: "authorProfileId" as any, // Custom field using the same watched value for preview
            label: "Profile Preview",
            type: "custom",
            gridSpan: 12,
            renderCustom: (methods) => {
              const selectedId = methods.watch("authorProfileId");
              const selectedProfile = profiles.find((p) => p.id === selectedId) ?? null;
              if (!selectedProfile) return null;

              return (
                <div className="border-border bg-muted/30 space-y-3 rounded-none sm:rounded-lg border p-4 w-full">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="bg-muted ring-border/70 relative h-14 w-14 overflow-hidden rounded-none sm:rounded-xl ring-1">
                      {selectedProfile.avatar || selectedProfile.user.avatar ? (
                        <img
                          src={selectedProfile.avatar || selectedProfile.user.avatar || ""}
                          alt={getDisplayName(selectedProfile)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="text-muted-foreground flex h-full w-full items-center justify-center text-sm font-semibold">
                          {getInitials(selectedProfile)}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-foreground text-sm font-semibold">
                        {getDisplayName(selectedProfile)}
                      </div>
                      <div className="text-muted-foreground mt-1 text-xs leading-6">
                        {getDisplayDesignation(selectedProfile)} · {selectedProfile.user.email}
                      </div>
                    </div>
                  </div>
                </div>
              );
            },
          },
          { name: "quote", label: "Quote", type: "textarea", required: true, gridSpan: 12 },
          { name: "order", label: "Order", type: "number", gridSpan: 6 },
          {
            name: "status",
            label: "Status",
            type: "select",
            required: true,
            options: [
              { label: "Draft", value: "DRAFT" },
              { label: "Published", value: "PUBLISHED" },
              { label: "Archived", value: "ARCHIVED" },
            ],
            gridSpan: 6,
          },
          { name: "isFeatured", label: "Featured", type: "switch", gridSpan: 12 },
        ],
      },
    ],
  };

  const formattedDefaults = useMemo(() => {
    return {
      title: initialData?.title ?? "",
      quote: initialData?.quote ?? "",
      authorProfileId: initialData?.authorProfileId ?? "",
      type: (initialData?.type as QuoteFormValues["type"]) ?? "GENERAL",
      order: initialData?.order ?? 0,
      isFeatured: initialData?.isFeatured ?? false,
      status: (initialData?.status as QuoteFormValues["status"]) ?? "DRAFT",
    };
  }, [initialData]);

  const onFormSubmit = async (values: QuoteFormValues) => {
    const selectedProfile = profiles.find((p) => p.id === values.authorProfileId) ?? null;
    await onSubmit({
      title: values.title || null,
      quote: values.quote,
      authorProfileId: values.authorProfileId,
      authorName: selectedProfile ? getDisplayName(selectedProfile) : initialData?.authorName || "",
      authorDesignation:
        initialData?.authorDesignation ||
        (selectedProfile ? getDisplayDesignation(selectedProfile) : null),
      authorCompany: initialData?.authorCompany || null,
      authorPhoto:
        initialData?.authorPhoto || selectedProfile?.avatar || selectedProfile?.user.avatar || null,
      type: values.type,
      isFeatured: values.isFeatured,
      status: values.status,
      order: values.order,
    });
  };

  return (
    <FormEngine
      schema={QuoteFormSchema}
      config={config}
      defaultValues={formattedDefaults as any}
      onSubmit={onFormSubmit}
      isSubmitting={isSubmitting}
      submitText="Save Quote"
      folderPrefix="a2icoders"
    />
  );
}
