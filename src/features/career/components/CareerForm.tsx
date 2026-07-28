"use client";

import { useMemo } from "react";
import { FormEngine } from "@/shared/components/forms/FormEngine";
import { FormEngineConfig } from "@/shared/components/forms/form-engine.types";
import { CreateCareerSchema } from "../schemas/career.schema";
import { Career, CreateCareerPayload } from "../types/career.types";

interface CareerFormProps {
  initialData?: Career;
  onSubmit: (data: CreateCareerPayload) => Promise<void> | void;
  isSubmitting?: boolean;
  [key: string]: any;
}

export function CareerForm({
  initialData,
  onSubmit,
  isSubmitting = false,
}: CareerFormProps) {
  const config: FormEngineConfig<CreateCareerPayload> = {
    sections: [
      {
        title: "Basic Details",
        fields: [
          { name: "title", label: "Title", type: "text", required: true, gridSpan: 6 },
          { name: "slug", label: "Slug", type: "slug", sourceField: "title", required: true, gridSpan: 6 },
          { name: "location", label: "Location", type: "text", required: true, placeholder: "e.g. New York, Remote", gridSpan: 6 },
          {
            name: "type",
            label: "Type",
            type: "select",
            required: true,
            gridSpan: 6,
            options: [
              { value: "FULL_TIME", label: "Full Time" },
              { value: "PART_TIME", label: "Part Time" },
              { value: "CONTRACT", label: "Contract" },
              { value: "REMOTE", label: "Remote" },
              { value: "INTERNSHIP", label: "Internship" },
            ],
          },
          { name: "salaryRange", label: "Salary Range", type: "text", placeholder: "e.g. $80,000 - $120,000", gridSpan: 12 },
          { name: "shortDesc", label: "Short Desc", type: "textarea", gridSpan: 12 },
          {
            name: "contentJson",
            label: "Content Required",
            type: "editor",
            gridSpan: 12,
            editorProps: { variant: "career" },
          },
          { name: "applicationDeadline", label: "Application Deadline", type: "date", gridSpan: 12 },
          {
            name: "status",
            label: "Status",
            type: "select",
            required: true,
            gridSpan: 6,
            options: [
              { label: "Draft", value: "DRAFT" },
              { label: "Published", value: "PUBLISHED" },
              { label: "Archived", value: "ARCHIVED" },
            ],
          },
          { name: "order", label: "Order", type: "number", gridSpan: 6 },
          { name: "isOpen", label: "Is Open", type: "switch", gridSpan: 12 },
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
      salaryRange: initialData.salaryRange || "",
      applicationDeadline: initialData.applicationDeadline
        ? new Date(initialData.applicationDeadline).toISOString().split("T")[0]
        : "",
    };
  }, [initialData]);

  return (
    <FormEngine
      schema={CreateCareerSchema}
      config={config}
      defaultValues={formattedDefaults as any}
      onSubmit={onSubmit}
      isSubmitting={isSubmitting}
      submitText="Save Job"
      folderPrefix="a2icoders"
    />
  );
}
