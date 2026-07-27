"use client";

import { useEffect, useMemo } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { AlertCircle } from "lucide-react";

import { ContentEditorDynamic as ContentEditor } from "@/components/content/ContentEditorDynamic";
import type { RichContentDocument } from "@/components/content/types";
import { MediaUploader } from "@/components/media/MediaUploader";
import { useCategories } from "@/features/category";
import { useTags } from "@/features/tag";
import { MultiSelect, Select } from "@/shared/components";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import I18n from "@/shared/components/I18n";

import { CreateBlogSchema } from "../schemas/blog.schema";
import { Blog, CreateBlogPayload } from "../types/blog.types";

import { SelectOption } from "@/shared/components/Select";

interface BlogFormProps {
  initialData?: Blog & {
    categories?: { id: string; title: string }[];
    tags?: { id: string; title: string }[];
  };
  onSubmit: (data: CreateBlogPayload) => Promise<void> | void;
  isSubmitting?: boolean;
  categoryOptions?: SelectOption[];
  tagOptions?: SelectOption[];
}

export function BlogForm({
  initialData,
  onSubmit,
  isSubmitting = false,
  categoryOptions: externalCategoryOptions,
  tagOptions: externalTagOptions,
}: BlogFormProps) {
  // 🟢 Prisma Schema অনুযায়ী Category-র scope "BLOG" দিয়ে ফিল্টার করে ফেচিং
  const { data: categoriesData } = useCategories(
    externalCategoryOptions ? undefined : { scope: "BLOG", limit: 100 }
  );
  const { data: tagsData } = useTags(
    externalTagOptions ? undefined : { limit: 100 }
  );

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof CreateBlogSchema>, unknown, CreateBlogPayload>({
    resolver: zodResolver(CreateBlogSchema),
    defaultValues: {
      title: initialData?.title || "",
      slug: initialData?.slug || "",
      excerpt: initialData?.excerpt || null,
      cardImage: initialData?.cardImage || null,
      readTime: initialData?.readTime || null,
      status: initialData?.status || "DRAFT",
      isFeatured: initialData?.isFeatured || false,
      seoTitle: initialData?.seoTitle || null,
      seoDescription: initialData?.seoDescription || null,
      categories: initialData?.categories?.map((c) => c.id) || [],
      tags: initialData?.tags?.map((t) => t.id) || [],
      contentJson: initialData?.contentJson ?? null,
      heroImage: initialData?.heroImage || null,
      heroVideoUrl: initialData?.heroVideoUrl || null,
      galleryImages: initialData?.galleryImages || [],
      demoVideoUrl: initialData?.demoVideoUrl || null,
      ogImage: initialData?.ogImage || null,
    },
  });

  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/--+/g, "-")
      .trim();

  const titleValue = useWatch({ control, name: "title" });
  const readTimeValue = useWatch({ control, name: "readTime" });
  const heroImageAlt = useWatch({ control, name: "heroImageAlt" });
  const cardImageAlt = useWatch({ control, name: "cardImageAlt" });
  const ogImageAlt = useWatch({ control, name: "ogImageAlt" });
  const galleryImagesAltTexts = useWatch({ control, name: "galleryImagesAltTexts" });

  useEffect(() => {
    if (!initialData && titleValue) {
      setValue("slug", generateSlug(titleValue), { shouldValidate: true });
    }
  }, [titleValue, setValue, initialData]);

  const onFormSubmit = async (data: CreateBlogPayload) => {
    await onSubmit(data);
  };

  // 🎯 Safe Extraction: external prop থাকলে সেটি নিবে, নয়তো API Data safe parse করবে
  const categoryOptions: SelectOption[] = useMemo(() => {
    if (externalCategoryOptions) return externalCategoryOptions;
    const items = Array.isArray(categoriesData)
      ? categoriesData
      : (categoriesData as any)?.data?.data || (categoriesData as any)?.data || [];
    return Array.isArray(items)
      ? items.map((cat: any) => ({ label: cat.title, value: cat.id }))
      : [];
  }, [externalCategoryOptions, categoriesData]);

  const tagOptions: SelectOption[] = useMemo(() => {
    if (externalTagOptions) return externalTagOptions;
    const items = Array.isArray(tagsData)
      ? tagsData
      : (tagsData as any)?.data?.data || (tagsData as any)?.data || [];
    return Array.isArray(items)
      ? items.map((tag: any) => ({ label: tag.title, value: tag.id }))
      : [];
  }, [externalTagOptions, tagsData]);

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="container-custom space-y-6">
      {/* 🟢 ১. বেসিক ইনফরমেশন সেকশন */}
      <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Title</I18n> *
              </label>
              <Input
                {...register("title")}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
              {errors.title && (
                <p className="text-destructive text-xs font-medium">{errors.title.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Slug</I18n> *
              </label>
              <Input
                {...register("slug")}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
              {errors.slug && (
                <p className="text-destructive text-xs font-medium">{errors.slug.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Status</I18n> *
              </label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    options={[
                      { label: "Draft", value: "DRAFT" },
                      { label: "Published", value: "PUBLISHED" },
                      { label: "Archived", value: "ARCHIVED" },
                    ]}
                  />
                )}
              />
              {errors.status && (
                <p className="text-destructive text-xs font-medium">{errors.status.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Read Time</I18n> <I18n>(Minutes)</I18n>
              </label>
              <Input
                type="number"
                {...register("readTime", { valueAsNumber: true })}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Categories</I18n>
              </label>
              <Controller
                control={control}
                name="categories"
                render={({ field }) => (
                  <MultiSelect
                    options={categoryOptions}
                    value={field.value || []}
                    onChange={field.onChange}
                    placeholder="Select Categories..."
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Tags</I18n>
              </label>
              <Controller
                control={control}
                name="tags"
                render={({ field }) => (
                  <MultiSelect
                    options={tagOptions}
                    value={field.value || []}
                    onChange={field.onChange}
                    placeholder="Select Tags..."
                  />
                )}
              />
            </div>
          </div>

          <div className="border-border flex items-center gap-3 border-y py-2">
            <Controller
              control={control}
              name="isFeatured"
              render={({ field }) => (
                <Switch id="isFeatured" checked={field.value} onCheckedChange={field.onChange} />
              )}
            />
            <label
              htmlFor="isFeatured"
              className="text-foreground cursor-pointer text-sm font-medium select-none"
            >
              <I18n>Is Featured</I18n>
            </label>
          </div>

          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Excerpt</I18n>
            </label>
            <Textarea
              {...register("excerpt")}
              rows={3}
              className="bg-background/50 resize-none rounded-xl focus-visible:ring-1"
            />
          </div>

          {/* Rich Content Editor */}
          <div className="border-border space-y-2 border-t pt-5">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Content Required</I18n>
            </label>
            <div className="border-border bg-background/20 overflow-hidden rounded-none sm:rounded-xl border p-1">
              <Controller
                control={control}
                name="contentJson"
                render={({ field }) => (
                  <ContentEditor
                    variant="blog"
                    value={field.value as any}
                    onChange={(json: RichContentDocument) => {
                      field.onChange(json);
                      if (!readTimeValue && json?.blocks) {
                        const estimatedWords = json.blocks.length * 30;
                        setValue("readTime", Math.max(1, Math.ceil(estimatedWords / 200)));
                      }
                    }}
                  />
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 🟢 ২. মিডিয়া আপলোড সেকশন */}
      <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
          <Controller
            control={control}
            name="cardImage"
            render={({ field }) => (
              <MediaUploader
                label={"Card Image"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/blogs"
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
                label={"Hero Image"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/blogs"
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
                label={"Hero Video Url"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/blogs"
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
                label={"Demo Video Url"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/blogs"
                accept="video/*"
                showAltText={false}
              />
            )}
          />

          <Controller
            control={control}
            name="ogImage"
            render={({ field }) => (
              <MediaUploader
                label={"Og Image"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/blogs"
                altText={ogImageAlt ?? ""}
                onAltTextChange={(val) => setValue("ogImageAlt", val || null)}
              />
            )}
          />

          <div className="sm:col-span-2">
            <Controller
              control={control}
              name="galleryImages"
              render={({ field }) => (
                <MediaUploader
                  label={"Gallery Images"}
                  value={Array.isArray(field.value) ? (field.value as string[]) : []}
                  onChange={(value) => field.onChange(Array.isArray(value) ? value : [])}
                  folder="a2icoders/blogs/gallery"
                  multiple
                  altTexts={galleryImagesAltTexts ?? undefined}
                  onAltTextsChange={(newAltTexts) => setValue("galleryImagesAltTexts", newAltTexts)}
                />
              )}
            />
          </div>
        </CardContent>
      </Card>

      {/* 🟢 ৩. এসইও সেকশন */}
      <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-4 p-6">
          <h3 className="text-foreground border-border border-b pb-2 text-base font-bold">
            <I18n>SEO Settings</I18n>
          </h3>
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Seo Title</I18n>
              </label>
              <Input
                {...register("seoTitle")}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Seo Description</I18n>
              </label>
              <Textarea
                {...register("seoDescription")}
                rows={2}
                className="bg-background/50 resize-none rounded-xl focus-visible:ring-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 🟢 ৪. এরর নোটিফিকেশন ও অ্যাকশন বাটন */}
      <div className="flex flex-col gap-4 pt-4">
        {Object.keys(errors).length > 0 && (
          <Alert
            variant="destructive"
            className="border-destructive/20 bg-destructive/10 rounded-xl"
          >
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs font-semibold">
              <I18n>Please resolve errors before saving changes:</I18n>{" "}
              {Object.keys(errors).join(", ")}
            </AlertDescription>
          </Alert>
        )}

        <div className="border-border flex justify-end gap-3 border-t pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.history.back()}
            className="border-border h-10 cursor-pointer rounded-xl px-5 shadow-sm transition-colors"
          >
            <I18n>Cancel</I18n>
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 cursor-pointer rounded-xl px-6 font-semibold shadow-sm transition-all"
          >
            {isSubmitting ? "Saving..." : <I18n>Save Blog</I18n>}
          </Button>
        </div>
      </div>
    </form>
  );
}