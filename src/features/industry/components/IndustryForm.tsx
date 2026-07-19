"use client";
import { useEffect } from "react";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { StatusSelect } from "@/shared/components";
import { CreateIndustrySchema } from "../schemas/industry.schema";
import { ContentEditorDynamic as ContentEditor } from "@/components/content/ContentEditorDynamic";
import type { RichContentDocument } from "@/components/content/types";
import I18n from "@/shared/components/I18n";
import { Industry, CreateIndustryPayload } from "../types/industry.types";

interface IndustryFormProps {
  initialData?: Industry;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function IndustryForm({ initialData, onSubmit, isSubmitting = false }: IndustryFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.input<typeof CreateIndustrySchema>, any, z.output<typeof CreateIndustrySchema>>({
    resolver: zodResolver(CreateIndustrySchema),
    defaultValues: {
      title: initialData?.title || "",
      slug: initialData?.slug || "",
      shortDesc: initialData?.shortDesc || null,
      icon: initialData?.icon || null,
      cardImage: (initialData?.cardImage ?? null) as string | null,
      heroImage: (initialData?.heroImage ?? null) as string | null,
      heroVideoUrl: (initialData?.heroVideoUrl ?? null) as string | null,
      demoVideoUrl: (initialData?.demoVideoUrl ?? null) as string | null,
      order: initialData?.order ?? 0,
      status: initialData?.status || "DRAFT",
      isFeatured: initialData?.isFeatured || false,
      seoTitle: (initialData?.seoTitle ?? null) as string | null,
      seoDescription: (initialData?.seoDescription ?? null) as string | null,
      ogImage: (initialData?.ogImage ?? null) as string | null,
      contentJson: (initialData?.contentJson ?? null) as RichContentDocument | null,
      galleryImages: initialData?.galleryImages || [],
    },
  });

  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/--+/g, "-")
      .trim();

  const cardImageAlt = watch("cardImageAlt");
  const heroImageAlt = watch("heroImageAlt");
  const galleryImagesAltTexts = watch("galleryImagesAltTexts");
  const iconAlt = watch("iconAlt");
  const titleValue = watch("title");
  useEffect(() => {
    if (!initialData && titleValue) {
      setValue("slug", generateSlug(titleValue), { shouldValidate: true });
    }
  }, [titleValue, setValue, initialData]);

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    await handleSubmit(onSubmit)(e);
  };

  return (
    <form onSubmit={onFormSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="text-foreground block text-sm font-medium">
            <>
              <I18n>Title</I18n>
            </>{" "}
            *
          </label>
          <input
            {...register("title")}
            className="border-border bg-background focus:ring-primary mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm focus:ring-1"
          />
          {errors.title && <span className="text-destructive text-xs">{errors.title.message}</span>}
        </div>
        <div>
          <label className="text-foreground block text-sm font-medium">
            <>
              <I18n>Slug</I18n>
            </>{" "}
            *
          </label>
          <input
            {...register("slug")}
            className="border-border bg-background focus:ring-primary mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm focus:ring-1"
          />
          {errors.slug && <span className="text-destructive text-xs">{errors.slug.message}</span>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="text-foreground mb-2 block text-sm font-medium">
            <>
              <I18n>Status</I18n>
            </>{" "}
            *
          </label>
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <StatusSelect value={field.value as string | undefined} onChange={field.onChange} />
            )}
          />
        </div>
        <div>
          <label className="text-foreground mb-2 block text-sm font-medium">
            <>
              <I18n>Order</I18n>
            </>
          </label>
          <input
            type="number"
            {...register("order", { valueAsNumber: true })}
            className="border-border bg-background focus:ring-primary block h-12 w-full rounded-xl border px-4 py-3 text-sm shadow-sm focus:ring-1"
          />
        </div>
      </div>

      <div>
        <label className="text-foreground block text-sm font-medium">
          <>
            <I18n>Short Desc</I18n>
          </>
        </label>
        <textarea
          {...register("shortDesc")}
          rows={2}
          className="border-border bg-background focus:ring-primary mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm focus:ring-1"
        />
      </div>

      <Controller
        control={control}
        name="icon"
        render={({ field }) => (
          <MediaUploader
            label="Icon"
            value={field.value as string | null | undefined}
            onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
            folder="a2icoders/industries/icons"
            altText={iconAlt ?? ""}
            onAltTextChange={(val) => setValue("iconAlt", val || null)}
          />
        )}
      />

      <div>
        <label className="text-foreground mb-2 block text-sm font-medium">
          <>
            <I18n>Content Json</I18n>
          </>{" "}
          *
        </label>
        <Controller
          control={control}
          name="contentJson"
          render={({ field }) => (
            <ContentEditor
              variant="industry"
              value={field.value as any}
              onChange={field.onChange}
            />
          )}
        />
      </div>

      <Controller
        control={control}
        name="cardImage"
        render={({ field }) => (
          <MediaUploader
            label="Card Image"
            value={field.value as string | null | undefined}
            onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
            folder="a2icoders/industries"
            altText={cardImageAlt ?? ""}
            onAltTextChange={(val) => setValue("cardImageAlt", val || null)}
          />
        )}
      />

      <Controller
        control={control}
        name="heroImage"
        render={({ field }) => (
          <MediaUploader
            label="Hero Image"
            value={field.value as string | null | undefined}
            onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
            folder="a2icoders/industries"
            altText={heroImageAlt ?? ""}
            onAltTextChange={(val) => setValue("heroImageAlt", val || null)}
          />
        )}
      />

      <Controller
        control={control}
        name="heroVideoUrl"
        render={({ field }) => (
          <MediaUploader
            label="Hero Video Url"
            value={field.value as string | null | undefined}
            onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
            folder="a2icoders/industries"
            accept="video/*"
            showAltText={false}
          />
        )}
      />

      <Controller
        control={control}
        name="demoVideoUrl"
        render={({ field }) => (
          <MediaUploader
            label="Demo Video Url"
            value={field.value as string | null | undefined}
            onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
            folder="a2icoders/industries"
            accept="video/*"
            showAltText={false}
          />
        )}
      />

      <Controller
        control={control}
        name="galleryImages"
        render={({ field }) => (
          <MediaUploader
            label="Gallery Images"
            value={field.value as string | null | undefined}
            onChange={(value) => field.onChange(Array.isArray(value) ? value : [])}
            folder="a2icoders/industries/gallery"
            multiple
            altTexts={galleryImagesAltTexts ?? undefined}
            onAltTextsChange={(newAltTexts) => setValue("galleryImagesAltTexts", newAltTexts)}
          />
        )}
      />

      <div className="flex gap-4">
        <label className="text-muted-foreground flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            {...register("isFeatured")}
            className="border-border text-primary focus:ring-primary h-4 w-4 rounded"
          />
          <>
            <I18n>Is Featured</I18n>
          </>
        </label>
      </div>

      <div className="border-border mt-8 space-y-6 border-t pt-8">
        <h3 className="text-foreground text-lg font-semibold">
          <>
            <I18n>Seo Information</I18n>
          </>
        </h3>
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="text-foreground block text-sm font-medium">
              <>
                <I18n>Seo Title</I18n>
              </>
            </label>
            <input
              {...register("seoTitle")}
              className="border-border bg-background focus:ring-primary mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm focus:ring-1"
            />
          </div>
          <div>
            <label className="text-foreground block text-sm font-medium">
              <>
                <I18n>Seo Description</I18n>
              </>
            </label>
            <textarea
              {...register("seoDescription")}
              rows={2}
              className="border-border bg-background focus:ring-primary mt-2 block w-full rounded-xl border px-4 py-3 text-sm shadow-sm focus:ring-1"
            />
          </div>
        </div>
      </div>

      <div className="border-border flex justify-end gap-3 border-t pt-6">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="border-border bg-muted/50 hover:bg-muted text-foreground inline-flex items-center justify-center rounded-full border px-6 py-2.5 text-sm font-semibold disabled:opacity-50"
        >
          <>
            <I18n>Cancel</I18n>
          </>
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-primary-foreground hover:bg-primary-hover inline-flex items-center justify-center rounded-full px-7 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50"
        >
          {isSubmitting ? "Saving" : "Save Industry"}
        </button>
      </div>
    </form>
  );
}
