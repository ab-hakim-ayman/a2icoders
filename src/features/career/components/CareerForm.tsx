"use client";
import { useState } from "react";
import { Select } from "@/shared/components";
import ContentEditor from "@/components/content/ContentEditor";
import I18n from "@/shared/components/I18n";
import { Career, CreateCareerPayload } from "../types/career.types";

interface CareerFormProps {
  initialData?: Career;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function CareerForm({ initialData, onSubmit, isSubmitting = false }: CareerFormProps) {
  const [formData, setFormData] = useState<
    Omit<CreateCareerPayload, "applicationDeadline"> & { applicationDeadline: string | null }
  >({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    location: initialData?.location || "",
    type: initialData?.type || "FULL_TIME",
    shortDesc: initialData?.shortDesc || null,
    contentJson: initialData?.contentJson || null,
    salaryRange: initialData?.salaryRange || null,
    status: initialData?.status ?? "DRAFT",
    isOpen: initialData?.isOpen ?? true,
    order: initialData?.order ?? 0,
    applicationDeadline: initialData?.applicationDeadline
      ? new Date(initialData.applicationDeadline).toISOString().split("T")[0]
      : null,
  });

  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/--+/g, "-")
      .trim();

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title,
      slug: prev.slug === generateSlug(prev.title) ? generateSlug(title) : prev.slug,
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      ...formData,
      applicationDeadline: formData.applicationDeadline
        ? new Date(formData.applicationDeadline)
        : null,
    } as CreateCareerPayload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="text-muted-foreground block text-sm font-medium">
            <>
              <I18n>Title</I18n>
            </>{" "}
            *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleTitleChange}
            required
            className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <div>
          <label className="text-muted-foreground block text-sm font-medium">
            <>
              <I18n>Slug</I18n>
            </>{" "}
            *
          </label>
          <input
            type="text"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            required
            className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="text-muted-foreground block text-sm font-medium">
            <>
              <I18n>Location</I18n>
            </>{" "}
            *
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="e.g. New York, Remote"
          />
        </div>

        <div>
          <label className="text-muted-foreground block text-sm font-medium">
            <>
              <I18n>Type</I18n>
            </>{" "}
            *
          </label>
          <Select
            name="type"
            value={formData.type}
            onValueChange={(value) =>
              setFormData((prev) => ({
                ...prev,
                type: value as CreateCareerPayload["type"],
              }))
            }
            options={[
              { value: "FULL_TIME", label: "Full Time" },
              { value: "PART_TIME", label: "Part Time" },
              { value: "CONTRACT", label: "Contract" },
              { value: "REMOTE", label: "Remote" },
              { value: "INTERNSHIP", label: "Internship" },
            ]}
            className="mt-2"
            ariaLabel="Job Type"
          />
        </div>
      </div>

      <div>
        <label className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Salary Range</I18n>
          </>
        </label>
        <input
          type="text"
          name="salaryRange"
          value={formData.salaryRange || ""}
          onChange={handleChange}
          className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="e.g. $80,000 - $120,000"
        />
      </div>

      <div>
        <label className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Short Desc</I18n>
          </>
        </label>
        <textarea
          name="shortDesc"
          value={formData.shortDesc || ""}
          onChange={handleChange}
          rows={6}
          className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      <ContentEditor
        value={formData.contentJson as any}
        onChange={(doc) => setFormData((prev) => ({ ...prev, contentJson: doc }))}
        variant="career"
      />

      <div>
        <label className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Application Deadline</I18n>
          </>
        </label>
        <input
          type="date"
          name="applicationDeadline"
          value={formData.applicationDeadline || ""}
          onChange={handleChange}
          className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="flex-1">
          <label className="text-muted-foreground block text-sm font-medium">
            <>
              <I18n>Status</I18n>
            </>
          </label>
          <Select
            name="status"
            value={formData.status}
            onValueChange={(val) =>
              setFormData((prev) => ({ ...prev, status: val as CreateCareerPayload["status"] }))
            }
            options={[
              { label: "Draft", value: "DRAFT" },
              { label: "Published", value: "PUBLISHED" },
              { label: "Archived", value: "ARCHIVED" },
            ]}
          />
        </div>
        <div className="flex-1">
          <label className="text-muted-foreground block text-sm font-medium">
            <>
              <I18n>Order</I18n>
            </>
          </label>
          <input
            type="number"
            name="order"
            value={formData.order}
            onChange={handleChange}
            min="0"
            className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
        <div className="mt-6 flex items-center gap-2">
          <input
            type="checkbox"
            name="isOpen"
            checked={formData.isOpen}
            onChange={handleChange}
            id="isOpen"
            className="text-primary focus:ring-primary border-border h-5 w-5 rounded"
          />
          <label htmlFor="isOpen" className="text-muted-foreground text-sm font-medium">
            <>
              <I18n>Is Open</I18n>
            </>
          </label>
        </div>
      </div>

      <div className="border-border flex justify-end gap-3 border-t pt-4">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="text-foreground border-border bg-muted hover:bg-muted inline-flex items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50"
        >
          <>
            <I18n>Cancel</I18n>
          </>
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium shadow-sm transition-all hover:shadow-sm disabled:pointer-events-none disabled:opacity-50"
        >
          {isSubmitting ? "Saving" : "Save Job"}
        </button>
      </div>
    </form>
  );
}
