"use client";
import { useState } from "react";
import { MediaUploader } from "@/components/media/MediaUploader";
import ContentEditor from "@/components/content/ContentEditor";
import { Select } from "@/shared/components";
import I18n from "@/shared/components/I18n";
import { Achievement, CreateAchievementPayload } from "../types/achievement.types";

interface AchievementFormProps {
  initialData?: Achievement;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function AchievementForm({
  initialData,
  onSubmit,
  isSubmitting = false,
}: AchievementFormProps) {
  const [formData, setFormData] = useState<CreateAchievementPayload>({
    title: initialData?.title || "",
    issuer: initialData?.issuer || "",
    achievedAt: initialData?.achievedAt ? new Date(initialData.achievedAt) : null,
    shortDesc: initialData?.shortDesc || null,
    icon: initialData?.icon || null,
    image: initialData?.image || null,
    cardImage: initialData?.cardImage || null,
    order: initialData?.order ?? 0,
    status: initialData?.status ?? "PUBLISHED",
    slug: initialData?.slug || "",
    type: initialData?.type || "AWARD",
    isFeatured: initialData?.isFeatured || false,
    heroImage: initialData?.heroImage || null,
    certificateUrl: initialData?.certificateUrl || null,
    ogImage: initialData?.ogImage || null,
    contentJson: initialData?.contentJson || null,
    heroImageAlt: undefined,
    cardImageAlt: undefined,
    ogImageAlt: undefined,
    imageAlt: undefined,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : type === "number"
            ? parseInt(value) || 0
            : value,
    }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      achievedAt: e.target.value ? new Date(e.target.value) : null,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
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
            onChange={handleChange}
            required
            className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="e.g. Best Agency 2024"
          />
        </div>

        <div>
          <label className="text-muted-foreground block text-sm font-medium">
            <>
              <I18n>Issuer</I18n>
            </>{" "}
            *
          </label>
          <input
            type="text"
            name="issuer"
            value={formData.issuer}
            onChange={handleChange}
            required
            className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="e.g. Awwwards"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="text-muted-foreground block text-sm font-medium">
            <>
              <I18n>Achieved At</I18n>
            </>
          </label>
          <input
            type="date"
            name="achievedAt"
            value={formData.achievedAt ? formData.achievedAt.toISOString().split("T")[0] : ""}
            onChange={handleDateChange}
            className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <div>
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
            className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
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
          rows={3}
          className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Brief description of the achievement..."
        />
      </div>

      <ContentEditor
        value={formData.contentJson as any}
        onChange={(doc) => setFormData((prev) => ({ ...prev, contentJson: doc }))}
        variant="achievement"
      />

      <MediaUploader
        label="Icon"
        value={formData.icon}
        onChange={(value) =>
          setFormData((prev) => ({
            ...prev,
            icon: typeof value === "string" ? value : null,
          }))
        }
        folder="a2icoders/achievements/icons"
        helperText="Upload Icon Image"
        altText={formData.iconAlt ?? ""}
        onAltTextChange={(val) => setFormData((prev) => ({ ...prev, iconAlt: val || null }))}
      />

      <MediaUploader
        label="Image"
        value={formData.image}
        onChange={(value) =>
          setFormData((prev) => ({
            ...prev,
            image: typeof value === "string" ? value : null,
          }))
        }
        folder="a2icoders/achievements"
        helperText="Upload Main Image"
        altText={formData.imageAlt ?? ""}
        onAltTextChange={(val) => setFormData((prev) => ({ ...prev, imageAlt: val || null }))}
      />

      <MediaUploader
        label="Card Image"
        value={formData.cardImage}
        onChange={(value) =>
          setFormData((prev) => ({
            ...prev,
            cardImage: typeof value === "string" ? value : null,
          }))
        }
        folder="a2icoders/achievements"
        helperText="Upload Card Image"
        altText={formData.cardImageAlt ?? ""}
        onAltTextChange={(val) => setFormData((prev) => ({ ...prev, cardImageAlt: val || null }))}
      />

      <div>
        <label className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Slug</I18n>
          </>
        </label>
        <input
          type="text"
          name="slug"
          value={formData.slug}
          onChange={handleChange}
          required
          className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      <div>
        <label className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Type</I18n>
          </>
        </label>
        <Select
          name="type"
          value={formData.type}
          onValueChange={(val) =>
            setFormData((prev) => ({ ...prev, type: val as CreateAchievementPayload["type"] }))
          }
          options={[
            { label: "Award", value: "AWARD" },
            { label: "Certification", value: "CERTIFICATION" },
            { label: "Recognition", value: "RECOGNITION" },
            { label: "Milestone", value: "MILESTONE" },
            { label: "Other", value: "OTHER" },
          ]}
        />
      </div>

      <div className="flex gap-4">
        <label className="text-muted-foreground flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="isFeatured"
            checked={formData.isFeatured}
            onChange={handleChange}
            className="border-border-variant text-primary focus:ring-primary/20 h-4 w-4 rounded"
          />
          <>
            <I18n>Is Featured</I18n>
          </>
        </label>
      </div>

      <MediaUploader
        label="Hero Image"
        value={formData.heroImage}
        onChange={(value) =>
          setFormData((prev) => ({
            ...prev,
            heroImage: typeof value === "string" ? value : null,
          }))
        }
        folder="a2icoders/achievements"
        helperText="Upload Hero Image"
        altText={formData.heroImageAlt ?? ""}
        onAltTextChange={(val) => setFormData((prev) => ({ ...prev, heroImageAlt: val || null }))}
      />

      <div>
        <label className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Certificate Url</I18n>
          </>
        </label>
        <input
          type="url"
          name="certificateUrl"
          value={formData.certificateUrl || ""}
          onChange={handleChange}
          className="bg-input text-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 border-border placeholder:text-muted-foreground mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-sm transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      <MediaUploader
        label="Og Image"
        value={formData.ogImage}
        onChange={(value) =>
          setFormData((prev) => ({
            ...prev,
            ogImage: typeof value === "string" ? value : null,
          }))
        }
        folder="a2icoders/achievements"
        helperText="Upload Og Image"
        altText={formData.ogImageAlt ?? ""}
        onAltTextChange={(val) => setFormData((prev) => ({ ...prev, ogImageAlt: val || null }))}
      />

      <div>
        <label className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Status</I18n>
          </>
        </label>
        <Select
          name="status"
          value={formData.status}
          onValueChange={(val) =>
            setFormData((prev) => ({ ...prev, status: val as CreateAchievementPayload["status"] }))
          }
          options={[
            { label: "Draft", value: "DRAFT" },
            { label: "Published", value: "PUBLISHED" },
            { label: "Archived", value: "ARCHIVED" },
          ]}
        />
      </div>

      <div className="border-border flex justify-end gap-3 border-t pt-4">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="text-foreground border-border bg-muted hover:bg-muted inline-flex items-center justify-center rounded-md border px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50"
        >
          <>
            <I18n>Cancel</I18n>
          </>
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center rounded-md px-6 py-2.5 text-sm font-medium shadow-sm transition-all hover:shadow-sm disabled:pointer-events-none disabled:opacity-50"
        >
          {isSubmitting ? "Saving" : "Save Achievement"}
        </button>
      </div>
    </form>
  );
}
