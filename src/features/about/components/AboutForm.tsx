"use client";
import { useEffect } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { CreateAboutSchema } from "../schemas/about.schema";
import { ContentEditorDynamic as ContentEditor } from "@/components/content/ContentEditorDynamic";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { About, CreateAboutPayload } from "../types/about.types";

interface AboutFormProps {
  initialData?: About;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function AboutForm({ initialData, onSubmit, isSubmitting = false }: AboutFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof CreateAboutSchema>, unknown, CreateAboutPayload>({
    resolver: zodResolver(CreateAboutSchema),
    defaultValues: {
      title: initialData?.title || "",
      shortDesc: initialData?.shortDesc || null,
      contentJson: initialData?.contentJson || null,
      heroImage: initialData?.heroImage || null,
      galleryImages: initialData?.galleryImages || [],
      ogImage: initialData?.ogImage || null,
      status: initialData?.status || "DRAFT",
    },
  });

  const heroImageAlt = useWatch({ control, name: "heroImageAlt" });
  const ogImageAlt = useWatch({ control, name: "ogImageAlt" });
  const galleryImagesAltTexts = useWatch({ control, name: "galleryImagesAltTexts" });

  const onFormSubmit = async (data: CreateAboutPayload) => {
    await onSubmit({
      ...data,
      contentJson:
        typeof data.contentJson === "string" && data.contentJson.trim() === ""
          ? null
          : data.contentJson,
    });
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="container-custom space-y-6">
      {}
      <Card className="border-border/50 bg-card/60 rounded-lg shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Title</I18n>
                </>{" "}
                *
              </label>
              <Input
                {...register("title")}
                className="bg-background/50 /45 h-11 rounded-sm focus-visible:ring-1"
              />
              {errors.title && (
                <p className="text-destructive text-xs font-medium">{errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Status</I18n>
                </>{" "}
                *
              </label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 /45 h-11 rounded-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-lg border shadow-md backdrop-blur-sm">
                      <SelectItem value="DRAFT" className="cursor-pointer rounded-sm">
                        <I18n>Draft</I18n>
                      </SelectItem>
                      <SelectItem value="PUBLISHED" className="cursor-pointer rounded-sm">
                        <I18n>Published</I18n>
                      </SelectItem>
                      <SelectItem value="ARCHIVED" className="cursor-pointer rounded-sm">
                        <I18n>Archived</I18n>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.status && (
                <p className="text-destructive text-xs font-medium">{errors.status.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <>
                <I18n>Short Desc</I18n>
              </>
            </label>
            <Textarea
              {...register("shortDesc")}
              rows={3}
              className="bg-background/50 /45 resize-none rounded-sm focus-visible:ring-1"
            />
            {errors.shortDesc && (
              <p className="text-destructive text-xs font-medium">{errors.shortDesc.message}</p>
            )}
          </div>

          {}
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Content</I18n>
            </label>
            <div className="border-border/50 bg-background/20 overflow-hidden rounded-md border p-1">
              <Controller
                control={control}
                name="contentJson"
                render={({ field }) => (
                  <ContentEditor
                    variant="about"
                    value={field.value as any}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {}
      <Card className="border-border/50 bg-card/60 rounded-lg shadow-sm backdrop-blur-xs">
        <CardContent className="grid grid-cols-1 gap-6 p-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Controller
              control={control}
              name="heroImage"
              render={({ field }) => (
                <MediaUploader
                  label="Hero Image"
                  value={typeof field.value === "string" ? field.value : null}
                  onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                  folder="a2icoders/abouts"
                  helperText="Upload the about image into the media library."
                  altText={heroImageAlt ?? ""}
                  onAltTextChange={(val) => setValue("heroImageAlt", val || null)}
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
                  folder="a2icoders/abouts/og"
                  helperText="Upload the Open Graph image."
                  altText={ogImageAlt ?? ""}
                  onAltTextChange={(val) => setValue("ogImageAlt", val || null)}
                />
              )}
            />
          </div>

          <div className="sm:col-span-2">
            <Controller
              control={control}
              name="galleryImages"
              render={({ field }) => (
                <MediaUploader
                  label="Gallery Images"
                  value={Array.isArray(field.value) ? (field.value as string[]) : []}
                  onChange={(value) => field.onChange(Array.isArray(value) ? value : [])}
                  folder="a2icoders/abouts/gallery"
                  helperText="Upload gallery images for the about section."
                  multiple
                  altTexts={galleryImagesAltTexts ?? undefined}
                  onAltTextsChange={(newAltTexts) => setValue("galleryImagesAltTexts", newAltTexts)}
                />
              )}
            />
          </div>
        </CardContent>
      </Card>

      {}
      <div className="flex flex-col gap-4 pt-4">
        {Object.keys(errors).length > 0 && (
          <Alert
            variant="destructive"
            className="border-destructive/20 bg-destructive/10 rounded-md"
          >
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs font-semibold">
              <I18n>Please resolve errors before saving changes:</I18n>{" "}
              {Object.keys(errors).join(", ")}
            </AlertDescription>
          </Alert>
        )}

        <div className="border-border/50 flex justify-end gap-3 border-t pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.history.back()}
            className="border-border/80 h-10 cursor-pointer rounded-md px-5 shadow-sm transition-colors"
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
            {isSubmitting ? "Saving" : "Save"}
          </Button>
        </div>
      </div>
    </form>
  );
}
