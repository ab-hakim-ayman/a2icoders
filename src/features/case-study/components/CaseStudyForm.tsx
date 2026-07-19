"use client";
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { MultiSelect } from "@/shared/components";
import { CreateCaseStudySchema } from "../schemas/case-study.schema";
import { ContentEditorDynamic as ContentEditor } from "@/components/content/ContentEditorDynamic";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { CaseStudy, CreateCaseStudyPayload } from "../types/case-study.types";

interface CaseStudyFormProps {
  initialData?: CaseStudy;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function CaseStudyForm({ initialData, onSubmit, isSubmitting = false }: CaseStudyFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.input<typeof CreateCaseStudySchema>, unknown, CreateCaseStudyPayload>({
    resolver: zodResolver(CreateCaseStudySchema),
    defaultValues: {
      title: initialData?.title || "",
      slug: initialData?.slug || "",
      shortDesc: initialData?.shortDesc || null,
      projectId: initialData?.projectId || "",
      testimonialIds: initialData?.testimonials?.map((t: any) => t.id) || [],
      categoryIds: initialData?.categories?.map((c: any) => c.id) || [],
      tagIds: initialData?.tags?.map((t: any) => t.id) || [],
      cardImage: (initialData?.cardImage ?? null) as string | null,
      galleryImages: initialData?.galleryImages || [],
      status: initialData?.status || "DRAFT",
      isFeatured: initialData?.isFeatured || false,
      seoTitle: (initialData?.seoTitle ?? null) as string | null,
      seoDescription: (initialData?.seoDescription ?? null) as string | null,
      ogImage: (initialData?.ogImage ?? null) as string | null,
      contentJson: (initialData?.contentJson ?? null) as any,
      heroImage: (initialData?.heroImage ?? null) as string | null,
      heroVideoUrl: (initialData?.heroVideoUrl ?? null) as string | null,
      demoVideoUrl: (initialData?.demoVideoUrl ?? null) as string | null,
      order: initialData?.order ?? 0,
    },
  });

  const [projectOptions, setProjectOptions] = useState<{ label: string; value: string }[]>([]);
  const [testimonialOptions, setTestimonialOptions] = useState<{ label: string; value: string }[]>(
    []
  );
  const [categoryOptions, setCategoryOptions] = useState<{ label: string; value: string }[]>([]);
  const [tagOptions, setTagOptions] = useState<{ label: string; value: string }[]>([]);

  useEffect(() => {
    const fetchRelations = async () => {
      try {
        const [projRes, testRes, catRes, tagRes] = await Promise.all([
          fetch("/api/admin/projects?limit=100")
            .then((res) => res.json())
            .catch(() => null),
          fetch("/api/admin/testimonials?limit=100")
            .then((res) => res.json())
            .catch(() => null),
          fetch("/api/admin/categories?scope=CASE_STUDY&limit=100")
            .then((res) => res.json())
            .catch(() => null),
          fetch("/api/admin/tags?limit=100")
            .then((res) => res.json())
            .catch(() => null),
        ]);
        const getArray = (res: any) =>
          Array.isArray(res?.data) ? res.data : Array.isArray(res?.data?.data) ? res.data.data : [];
        setProjectOptions(getArray(projRes).map((p: any) => ({ label: p.title, value: p.id })));
        setTestimonialOptions(
          getArray(testRes).map((t: any) => ({ label: t.authorName, value: t.id }))
        );
        setCategoryOptions(getArray(catRes).map((c: any) => ({ label: c.title, value: c.id })));
        setTagOptions(getArray(tagRes).map((t: any) => ({ label: t.title, value: t.id })));
      } catch (err) {
        console.error("Failed to load select options", err);
      }
    };
    fetchRelations();
  }, []);

  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/--+/g, "-")
      .trim();

  const titleValue = watch("title");
  const heroImageAlt = watch("heroImageAlt");
  const cardImageAlt = watch("cardImageAlt");
  const ogImageAlt = watch("ogImageAlt");
  const galleryImagesAltTexts = watch("galleryImagesAltTexts");

  useEffect(() => {
    if (!initialData && titleValue) {
      setValue("slug", generateSlug(titleValue), { shouldValidate: true });
    }
  }, [titleValue, setValue, initialData]);

  const onFormSubmit = async (data: CreateCaseStudyPayload) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="container-custom space-y-6 3xl:space-y-8 5xl:space-y-10">
      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-6 3xl:space-y-8 5xl:space-y-10 p-6 3xl:p-8 5xl:p-10">
          <div className="grid grid-cols-1 gap-6 3xl:gap-8 5xl:gap-10 md:grid-cols-2">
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
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                      <SelectItem value="DRAFT" className="cursor-pointer rounded-lg">
                        <I18n>Draft</I18n>
                      </SelectItem>
                      <SelectItem value="PUBLISHED" className="cursor-pointer rounded-lg">
                        <I18n>Published</I18n>
                      </SelectItem>
                      <SelectItem value="ARCHIVED" className="cursor-pointer rounded-lg">
                        <I18n>Archived</I18n>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Project</I18n> *
              </label>
              <Controller
                control={control}
                name="projectId"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-xl">
                      <SelectValue placeholder="Select Project..." />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                      {projectOptions.map((opt) => (
                        <SelectItem
                          key={opt.value}
                          value={opt.value}
                          className="cursor-pointer rounded-lg"
                        >
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.projectId && (
                <p className="text-destructive text-xs font-medium">{errors.projectId.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Testimonials</I18n>
              </label>
              <Controller
                control={control}
                name="testimonialIds"
                render={({ field }) => (
                  <MultiSelect
                    options={testimonialOptions}
                    value={field.value || []}
                    onChange={field.onChange}
                    placeholder="Select Testimonials..."
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Order</I18n>
              </label>
              <Input
                type="number"
                {...register("order", { valueAsNumber: true })}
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
                name="categoryIds"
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
                name="tagIds"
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

          <div className="border-border/50 flex items-center gap-3 border-y py-2">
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
              <I18n>Short Desc</I18n>
            </label>
            <Textarea
              {...register("shortDesc")}
              rows={3}
              className="bg-background/50 resize-none rounded-xl focus-visible:ring-1"
            />
          </div>

          <div className="border-border/50 space-y-2 border-t pt-5">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Content</I18n>
            </label>
            <div className="border-border/50 bg-background/20 overflow-hidden rounded-none sm:rounded-xl border p-1">
              <Controller
                control={control}
                name="contentJson"
                render={({ field }) => (
                  <ContentEditor
                    variant="caseStudy"
                    value={field.value as any}
                    onChange={(val: any) => field.onChange(val)}
                  />
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="grid grid-cols-1 gap-6 3xl:gap-8 5xl:gap-10 p-6 3xl:p-8 5xl:p-10 sm:grid-cols-2">
          <Controller
            control={control}
            name="cardImage"
            render={({ field }) => (
              <MediaUploader
                label={"Card Image"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/case-studies"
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
                folder="a2icoders/case-studies"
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
                folder="a2icoders/case-studies"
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
                folder="a2icoders/case-studies"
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
                folder="a2icoders/case-studies"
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
                  folder="a2icoders/case-studies/gallery"
                  multiple
                  altTexts={galleryImagesAltTexts ?? undefined}
                  onAltTextsChange={(newAltTexts) => setValue("galleryImagesAltTexts", newAltTexts)}
                />
              )}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-4 p-6 3xl:p-8 5xl:p-10">
          <h3 className="text-foreground border-border/50 border-b pb-2 text-base font-bold">
            SEO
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

      <div className="flex flex-col gap-4 pt-4 3xl:gap-6 5xl:gap-8">
        {Object.keys(errors).length > 0 && (
          <Alert
            variant="destructive"
            className="border-destructive/20 bg-destructive/10 rounded-xl"
          >
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs font-semibold">
              <I18n>Please resolve errors before saving:</I18n> {Object.keys(errors).join(", ")}
            </AlertDescription>
          </Alert>
        )}

        <div className="border-border/50 flex justify-end gap-3 border-t pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.history.back()}
            className="border-border/80 h-10 cursor-pointer rounded-xl px-5 shadow-sm transition-colors"
          >
            <I18n>Cancel</I18n>
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 cursor-pointer rounded-xl px-6 font-semibold shadow-sm transition-all"
          >
            {isSubmitting ? "Saving" : <I18n>Save Case Study</I18n>}
          </Button>
        </div>
      </div>
    </form>
  );
}
