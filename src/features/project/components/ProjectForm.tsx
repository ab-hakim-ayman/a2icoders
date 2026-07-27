"use client";
import { useMemo, useState, useEffect } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { MultiSelect, Select } from "@/shared/components";
import type { ApiResponse, PaginatedResponse } from "@/shared/types";
import { CreateProjectSchema } from "../schemas/project.schema";
import { ContentEditorDynamic as ContentEditor } from "@/components/content/ContentEditorDynamic";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { Project, CreateProjectPayload } from "../types/project.types";
import { useCategories } from "@/features/category";
import { useTags } from "@/features/tag";
import { useTechnologies } from "@/features/technology";
import { useServices } from "@/features/service";
import { useClients } from "@/features/client";
import { useIndustries } from "@/features/industry";
import { SelectOption } from "@/shared/components/Select";

interface ProjectFormProps {
  initialData?: Project;
  onSubmit: (data: CreateProjectPayload) => Promise<void> | void;
  isSubmitting?: boolean;
  categoryOptions?: SelectOption[];
  tagOptions?: SelectOption[];
  technologyOptions?: SelectOption[];
  serviceOptions?: SelectOption[];
  clientOptions?: SelectOption[];
  industryOptions?: SelectOption[];
}

export function ProjectForm({
  initialData,
  onSubmit,
  isSubmitting = false,
  categoryOptions: externalCategoryOptions,
  tagOptions: externalTagOptions,
  technologyOptions: externalTechnologyOptions,
  serviceOptions: externalServiceOptions,
  clientOptions: externalClientOptions,
  industryOptions: externalIndustryOptions,
}: ProjectFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof CreateProjectSchema>, unknown, CreateProjectPayload>({
    resolver: zodResolver(CreateProjectSchema),
    defaultValues: {
      title: initialData?.title || "",
      slug: initialData?.slug || "",
      shortDesc: initialData?.shortDesc || "",
      cardImage: initialData?.cardImage || null,
      galleryImages: initialData?.galleryImages || [],
      githubUrl: initialData?.githubUrl || null,
      liveUrl: initialData?.liveUrl || null,
      demoVideoUrl: initialData?.demoVideoUrl || null,
      heroImage: initialData?.heroImage || null,
      heroVideoUrl: initialData?.heroVideoUrl || null,
      ogImage: initialData?.ogImage || null,
      startDate: initialData?.startDate
        ? new Date(initialData.startDate).toISOString().split("T")[0]
        : "",
      endDate: initialData?.endDate
        ? new Date(initialData.endDate).toISOString().split("T")[0]
        : "",
      status: initialData?.status || "DRAFT",
      isFeatured: initialData?.isFeatured || false,
      order: initialData?.order || 0,
      clientId: initialData?.clientId || null,
      industryId: initialData?.industryId || null,
      technologyIds: initialData?.technologies?.map((t) => t.id) || [],
      serviceIds: initialData?.services?.map((s) => s.id) || [],
      categoryIds: initialData?.categories?.map((c) => c.id) || [],
      tagIds: initialData?.tags?.map((t) => t.id) || [],
      contentJson: initialData?.contentJson ?? null,
      seoTitle: initialData?.seoTitle || "",
      seoDescription: initialData?.seoDescription || "",
    },
  });

  const { data: categoriesData } = useCategories(
    externalCategoryOptions ? undefined : { scope: "PROJECT", limit: 100 }
  );
  const { data: tagsData } = useTags(externalTagOptions ? undefined : { limit: 100 });
  const { data: technologiesData } = useTechnologies(
    externalTechnologyOptions ? undefined : { limit: 100 }
  );
  const { data: servicesData } = useServices(
    externalServiceOptions ? undefined : { limit: 100 }
  );
  const { data: clientsData } = useClients(externalClientOptions ? undefined : { limit: 100 });
  const { data: industriesData } = useIndustries(
    externalIndustryOptions ? undefined : { limit: 100 }
  );

  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/--+/g, "-")
      .trim();

  const titleValue = useWatch({ control, name: "title" });
  const heroImageAlt = useWatch({ control, name: "heroImageAlt" });
  const cardImageAlt = useWatch({ control, name: "cardImageAlt" });
  const ogImageAlt = useWatch({ control, name: "ogImageAlt" });
  const galleryImagesAltTexts = useWatch({ control, name: "galleryImagesAltTexts" });
  useEffect(() => {
    if (!initialData && titleValue) {
      setValue("slug", generateSlug(titleValue), { shouldValidate: true });
    }
  }, [titleValue, setValue, initialData]);

  const onFormSubmit = async (data: CreateProjectPayload) => {
    await onSubmit(data);
  };

  const categoryOptions: SelectOption[] = useMemo(() => {
    if (externalCategoryOptions) return externalCategoryOptions;
    const items = Array.isArray(categoriesData)
      ? categoriesData
      : (categoriesData as any)?.data?.data || (categoriesData as any)?.data || [];
    return Array.isArray(items)
      ? items.map((item: any) => ({ label: item.title, value: item.id }))
      : [];
  }, [externalCategoryOptions, categoriesData]);

  const tagOptions: SelectOption[] = useMemo(() => {
    if (externalTagOptions) return externalTagOptions;
    const items = Array.isArray(tagsData)
      ? tagsData
      : (tagsData as any)?.data?.data || (tagsData as any)?.data || [];
    return Array.isArray(items)
      ? items.map((item: any) => ({ label: item.title, value: item.id }))
      : [];
  }, [externalTagOptions, tagsData]);

  const technologyOptions: SelectOption[] = useMemo(() => {
    if (externalTechnologyOptions) return externalTechnologyOptions;
    const items = Array.isArray(technologiesData)
      ? technologiesData
      : (technologiesData as any)?.data?.data || (technologiesData as any)?.data || [];
    return Array.isArray(items)
      ? items.map((item: any) => ({ label: item.title, value: item.id }))
      : [];
  }, [externalTechnologyOptions, technologiesData]);

  const serviceOptions: SelectOption[] = useMemo(() => {
    if (externalServiceOptions) return externalServiceOptions;
    const items = Array.isArray(servicesData)
      ? servicesData
      : (servicesData as any)?.data?.data || (servicesData as any)?.data || [];
    return Array.isArray(items)
      ? items.map((item: any) => ({ label: item.title, value: item.id }))
      : [];
  }, [externalServiceOptions, servicesData]);

  const clientOptions: SelectOption[] = useMemo(() => {
    if (externalClientOptions) return externalClientOptions;
    const items = Array.isArray(clientsData)
      ? clientsData
      : (clientsData as any)?.data?.data || (clientsData as any)?.data || [];
    return Array.isArray(items)
      ? items.map((item: any) => ({ label: item.title, value: item.id }))
      : [];
  }, [externalClientOptions, clientsData]);

  const industryOptions: SelectOption[] = useMemo(() => {
    if (externalIndustryOptions) return externalIndustryOptions;
    const items = Array.isArray(industriesData)
      ? industriesData
      : (industriesData as any)?.data?.data || (industriesData as any)?.data || [];
    return Array.isArray(items)
      ? items.map((item: any) => ({ label: item.title, value: item.id }))
      : [];
  }, [externalIndustryOptions, industriesData]);

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="container-custom mx-auto space-y-6">
      { }
      <Card className="border-border bg-card/60 rounded-lg shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Title</I18n>
                </>{" "}
                *
              </label>
              <Input
                {...register("title")}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
              {errors.title && (
                <p className="text-destructive text-xs font-medium">{errors.title.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Slug</I18n>
                </>{" "}
                *
              </label>
              <Input
                {...register("slug")}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
              {errors.slug && (
                <p className="text-destructive text-xs font-medium">{errors.slug.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Status</I18n>
                </>{" "}
                *
              </label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange} options={[
                    { label: "Draft", value: "DRAFT" },
                    { label: "Published", value: "PUBLISHED" },
                    { label: "Archived", value: "ARCHIVED" },
                  ]} />
                )}
              />
              {errors.status && (
                <p className="text-destructive text-xs font-medium">{errors.status.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Order</I18n>
                </>
              </label>
              <Input
                type="number"
                {...register("order", { valueAsNumber: true })}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-foreground/85 text-sm font-semibold tracking-wide">
              <>
                <I18n>Short Desc</I18n>
              </>
            </label>
            <Textarea
              {...register("shortDesc")}
              rows={3}
              className="bg-background/45 resize-none rounded-sm focus-visible:ring-1"
            />
            {errors.shortDesc && (
              <p className="text-destructive text-xs font-medium">{errors.shortDesc.message}</p>
            )}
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
              <>
                <I18n>Is Featured</I18n>
              </>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Client</I18n>
                </>
              </label>
              <Controller
                control={control}
                name="clientId"
                render={({ field }) => (
                  <Select value={(field.value as string | undefined | null) || ""} onValueChange={field.onChange} options={[
                    { label: "None", value: "" },
                    ...clientOptions.map((opt) => ({ label: opt.label, value: opt.value })),
                  ]} placeholder="Select Client..." />
                )}
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Industry</I18n>
                </>
              </label>
              <Controller
                control={control}
                name="industryId"
                render={({ field }) => (
                  <Select value={(field.value as string | undefined | null) || ""} onValueChange={field.onChange} options={[
                    { label: "None", value: "" },
                    ...industryOptions.map((opt) => ({ label: opt.label, value: opt.value })),
                  ]} placeholder="Select Industry..." />
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Technologies</I18n>
                </>
              </label>
              <Controller
                control={control}
                name="technologyIds"
                render={({ field }) => (
                  <MultiSelect
                    options={technologyOptions}
                    value={Array.isArray(field.value) ? (field.value as string[]) : []}
                    onChange={field.onChange}
                    placeholder="Select Technologies..."
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Services</I18n>
                </>
              </label>
              <Controller
                control={control}
                name="serviceIds"
                render={({ field }) => (
                  <MultiSelect
                    options={serviceOptions}
                    value={Array.isArray(field.value) ? (field.value as string[]) : []}
                    onChange={field.onChange}
                    placeholder="Select Services..."
                  />
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <I18n>Categories</I18n>
              </label>
              <Controller
                control={control}
                name="categoryIds"
                render={({ field }) => (
                  <MultiSelect
                    options={categoryOptions}
                    value={Array.isArray(field.value) ? (field.value as string[]) : []}
                    onChange={field.onChange}
                    placeholder="Select Categories..."
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <I18n>Tags</I18n>
              </label>
              <Controller
                control={control}
                name="tagIds"
                render={({ field }) => (
                  <MultiSelect
                    options={tagOptions}
                    value={Array.isArray(field.value) ? (field.value as string[]) : []}
                    onChange={field.onChange}
                    placeholder="Select Tags..."
                  />
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      { }
      <Card className="border-border bg-card/60 rounded-lg shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <I18n>GitHub URL</I18n>
              </label>
              <Input
                type="url"
                {...register("githubUrl")}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <I18n>Live URL</I18n>
              </label>
              <Input
                type="url"
                {...register("liveUrl")}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <I18n>Start Date</I18n>
              </label>
              <Input
                type="date"
                {...register("startDate")}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <I18n>End Date</I18n>
              </label>
              <Input
                type="date"
                {...register("endDate")}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="border-border space-y-2 border-t pt-5">
            <label className="text-foreground/85 text-sm font-semibold tracking-wide">
              <>
                <I18n>Content</I18n>
              </>{" "}
              *
            </label>
            <div className="border-border bg-background/20 overflow-hidden rounded-none sm:rounded-lg border p-1">
              <Controller
                control={control}
                name="contentJson"
                render={({ field }) => (
                  <ContentEditor
                    variant="project"
                    value={field.value as any}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      { }
      <Card className="border-border bg-card/60 rounded-lg shadow-sm backdrop-blur-xs">
        <CardContent className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
          <Controller
            control={control}
            name="cardImage"
            render={({ field }) => (
              <MediaUploader
                label="Card Image"
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/projects"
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
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/projects"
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
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/projects"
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
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/projects"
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
                label="Og Image"
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/projects"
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
                  label="Gallery Images"
                  value={Array.isArray(field.value) ? (field.value as string[]) : []}
                  onChange={(value) => field.onChange(Array.isArray(value) ? value : [])}
                  folder="a2icoders/projects/gallery"
                  multiple
                  altTexts={galleryImagesAltTexts ?? undefined}
                  onAltTextsChange={(newAltTexts) => setValue("galleryImagesAltTexts", newAltTexts)}
                />
              )}
            />
          </div>
        </CardContent>
      </Card>

      { }
      <Card className="border-border bg-card/60 rounded-lg shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-4 p-6">
          <h3 className="text-foreground border-border border-b pb-2 text-base font-bold">
            <>
              <I18n>Seo Title</I18n>
            </>
          </h3>
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Seo Title</I18n>
                </>
              </label>
              <Input
                {...register("seoTitle")}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Seo Description</I18n>
                </>
              </label>
              <Textarea
                {...register("seoDescription")}
                rows={2}
                className="bg-background/45 resize-none rounded-sm focus-visible:ring-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      { }
      <div className="flex flex-col gap-4 pt-4">
        {Object.keys(errors).length > 0 && (
          <Alert
            variant="destructive"
            className="border-destructive/20 bg-destructive/10 rounded-lg"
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
            className="border-border h-10 cursor-pointer rounded-md px-5 shadow-sm transition-colors"
          >
            <>
              <I18n>Cancel</I18n>
            </>
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 cursor-pointer rounded-md px-6 font-semibold shadow-sm transition-all"
          >
            {isSubmitting ? "Saving" : "Save Project"}
          </Button>
        </div>
      </div>
    </form>
  );
}
