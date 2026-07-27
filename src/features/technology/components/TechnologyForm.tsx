"use client";
import { useMemo } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { CreateTechnologySchema } from "../schemas/technology.schema";
import { MediaUploader } from "@/components/media/MediaUploader";
import { MultiSelect, Select } from "@/shared/components";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { Technology, CreateTechnologyPayload } from "../types/technology.types";
import { useCategories } from "@/features/category";
import { useTags } from "@/features/tag";
import { SelectOption } from "@/shared/components/Select";

interface TechnologyFormProps {
  initialData?: Technology;
  onSubmit: (data: CreateTechnologyPayload) => Promise<void> | void;
  isSubmitting?: boolean;
  categoryOptions?: SelectOption[];
  tagOptions?: SelectOption[];
}

export function TechnologyForm({
  initialData,
  onSubmit,
  isSubmitting = false,
  categoryOptions: externalCategoryOptions,
  tagOptions: externalTagOptions,
}: TechnologyFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof CreateTechnologySchema>, unknown, CreateTechnologyPayload>({
    resolver: zodResolver(CreateTechnologySchema),
    defaultValues: {
      title: initialData?.title || "",
      logo: initialData?.logo || null,
      shortDesc: initialData?.shortDesc || null,
      order: initialData?.order || 0,
      status: initialData?.status || "DRAFT",
      categoryIds: initialData?.categories?.map((c: any) => c.id) || [],
      tagIds: initialData?.tags?.map((t: any) => t.id) || [],
    },
  });

  const { data: categoriesData } = useCategories(
    externalCategoryOptions ? undefined : { scope: "TECHNOLOGY", limit: 100 }
  );
  const { data: tagsData } = useTags(externalTagOptions ? undefined : { limit: 100 });

  const logoAlt = useWatch({ control, name: "logoAlt" });

  const onFormSubmit = async (data: CreateTechnologyPayload) => {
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

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="container-custom 3xl:space-y-9 5xl:space-y-10 mx-auto space-y-6 md:space-y-7 lg:space-y-8"
    >
      <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="3xl:space-y-9 5xl:space-y-10 3xl:p-9 5xl:p-10 space-y-6 p-6 md:space-y-7 md:p-7 lg:space-y-8 lg:p-8">
          <div className="3xl:gap-10 5xl:gap-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:gap-8">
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

            <Controller
              control={control}
              name="logo"
              render={({ field }) => (
                <MediaUploader
                  label="Logo"
                  value={typeof field.value === "string" ? field.value : null}
                  onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                  folder="a2icoders/technologies"
                  altText={logoAlt ?? ""}
                  onAltTextChange={(val) => setValue("logoAlt", val || null)}
                />
              )}
            />
          </div>

          <div className="3xl:gap-10 5xl:gap-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:gap-8">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Status</I18n> *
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
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Order</I18n>
              </label>
              <Input
                type="number"
                {...register("order", { valueAsNumber: true })}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
              {errors.order && (
                <p className="text-destructive text-xs font-medium">{errors.order.message}</p>
              )}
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
                    value={Array.isArray(field.value) ? (field.value as string[]) : []}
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
                    value={Array.isArray(field.value) ? (field.value as string[]) : []}
                    onChange={field.onChange}
                    placeholder="Select Tags..."
                  />
                )}
              />
            </div>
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
        </CardContent>
      </Card>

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
            {isSubmitting ? "Saving" : "Save"}
          </Button>
        </div>
      </div>
    </form>
  );
}
