"use client";

import { useMemo } from "react";
import { FormEngine } from "@/shared/components/forms/FormEngine";
import { FormEngineConfig } from "@/shared/components/forms/form-engine.types";
import { CreateTeamSchema, TEAM_TYPES } from "../schemas/team.schema";
import { Team, CreateTeamPayload } from "../types/team.types";

interface TeamFormProps {
  initialData?: Team;
  onSubmit: (data: CreateTeamPayload) => Promise<void> | void;
  isSubmitting?: boolean;
  [key: string]: any;
}

export function TeamForm({
  initialData,
  onSubmit,
  isSubmitting = false,
}: TeamFormProps) {
  const config: FormEngineConfig<CreateTeamPayload> = {
    sections: [
      {
        title: "Basic Details",
        fields: [
          { name: "title", label: "Title", type: "text", required: true, gridSpan: 6 },
          { name: "slug", label: "Slug", type: "slug", sourceField: "title", required: true, gridSpan: 6 },
          {
            name: "type",
            label: "Type",
            type: "select",
            required: true,
            gridSpan: 6,
            options: TEAM_TYPES.map((t) => ({
              label: t.split("_").map((w) => w.charAt(0) + w.slice(1).toLowerCase()).join(" "),
              value: t,
            })),
          },
          { name: "order", label: "Order", type: "number", gridSpan: 6 },
          {
            name: "status",
            label: "Status",
            type: "select",
            required: true,
            gridSpan: 12,
            options: [
              { label: "Draft", value: "DRAFT" },
              { label: "Published", value: "PUBLISHED" },
              { label: "Archived", value: "ARCHIVED" },
            ],
          },
          { name: "shortDesc", label: "Short Desc", type: "textarea", gridSpan: 12 },
          {
            name: "contentJson",
            label: "Content Required",
            type: "editor",
            gridSpan: 12,
            editorProps: { variant: "team" },
          },
        ],
      },
      {
        title: "Media Assets",
        fields: [
          { name: "heroImage", label: "Hero Image", type: "media", mediaFolder: "teams", altTextField: "heroImageAlt" as any, gridSpan: 6 },
          { name: "ogImage", label: "Og Image", type: "media", mediaFolder: "teams", altTextField: "ogImageAlt" as any, gridSpan: 6 },
        ],
      },
    ],
  };

  const formattedDefaults = useMemo(() => {
    if (!initialData) return undefined;
    return {
      ...initialData,
      shortDesc: initialData.shortDesc || "",
      contentJson: initialData.contentJson || null,
      heroImage: initialData.heroImage || null,
      ogImage: initialData.ogImage || null,
    };
  }, [initialData]);

  return (
    <FormEngine
      schema={CreateTeamSchema}
      config={config}
      defaultValues={formattedDefaults as any}
      onSubmit={onSubmit}
      isSubmitting={isSubmitting}
      submitText="Save Team"
      folderPrefix="a2icoders"
    />
  );
}
