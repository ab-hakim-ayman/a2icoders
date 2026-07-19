"use client";
import { useEffect } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { CreateGallerySchema } from "../schemas/gallery.schema";
import { ContentEditorDynamic as ContentEditor } from "@/components/content/ContentEditorDynamic";
import type { RichContentDocument } from "@/components/content/types";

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
import { Gallery, CreateGalleryPayload } from "../types/gallery.types";

interface GalleryFormProps {
  initialData?: Gallery;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function GalleryForm({ initialData, onSubmit, isSubmitting = false }: GalleryFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof CreateGallerySchema>, unknown, CreateGalleryPayload>({
    resolver: zodResolver(CreateGallerySchema),
    defaultValues: {
      title: initialData?.title || "",
      slug: initialData?.slug || "",
      shortDesc: initialData?.shortDesc || null,
      coverImage: initialData?.coverImage || null,
      order: initialData?.order ?? 0,
      status: initialData?.status ?? "DRAFT",
      contentJson: initialData?.contentJson ?? null,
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
  const coverImageAlt = useWatch({ control, name: "coverImageAlt" });
  const ogImageAlt = useWatch({ control, name: "ogImageAlt" });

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
    <form onSubmit={onFormSubmit} className="container-custom space-y-6">
      <Card className="border-border bg-card rounded-xl shadow-xs">
        <CardContent className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground text-sm font-semibold tracking-wide">
                <I18n>Title</I18n> *
              </label>
              <Input {...register("title")} className="h-11 rounded-xl focus-visible:ring-1" />
              {errors.title && (
                <p className="text-destructive text-xs font-medium">{errors.title.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground text-sm font-semibold tracking-wide">
                <I18n>Slug</I18n> *
              </label>
              <Input {...register("slug")} className="h-11 rounded-xl focus-visible:ring-1" />
              {errors.slug && (
                <p className="text-destructive text-xs font-medium">{errors.slug.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground text-sm font-semibold tracking-wide">
                <I18n>Status</I18n> *
              </label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border bg-background h-11 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border bg-popover rounded-xl border shadow-md">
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
              {errors.status && (
                <p className="text-destructive text-xs font-medium">{errors.status.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground text-sm font-semibold tracking-wide">
                <I18n>Order</I18n>
              </label>
              <Input
                type="number"
                {...register("order", { valueAsNumber: true })}
                className="h-11 rounded-xl focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-foreground text-sm font-semibold tracking-wide">
              <I18n>Short Desc</I18n>
            </label>
            <Textarea
              {...register("shortDesc")}
              rows={3}
              className="resize-none rounded-xl focus-visible:ring-1"
            />
          </div>

          <div className="border-border space-y-2 border-t pt-5">
            <label className="text-foreground text-sm font-semibold tracking-wide">
              <I18n>Content</I18n>
            </label>
            <div className="border-border bg-muted/20 overflow-hidden rounded-none sm:rounded-xl border p-1">
              <Controller
                control={control}
                name="contentJson"
                render={({ field }) => (
                  <ContentEditor
                    variant="gallery"
                    value={field.value as RichContentDocument | null}
                    onChange={(json: RichContentDocument) => field.onChange(json)}
                  />
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border bg-card rounded-xl shadow-xs">
        <CardContent className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
          <Controller
            control={control}
            name="coverImage"
            render={({ field }) => (
              <MediaUploader
                label={"Cover Image"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/galleries"
                altText={coverImageAlt ?? ""}
                onAltTextChange={(val) => setValue("coverImageAlt", val || null)}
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
                folder="a2icoders/galleries"
                altText={ogImageAlt ?? ""}
                onAltTextChange={(val) => setValue("ogImageAlt", val || null)}
              />
            )}
          />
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
              <I18n>Please resolve errors before saving:</I18n> {Object.keys(errors).join(", ")}
            </AlertDescription>
          </Alert>
        )}

        <div className="border-border flex justify-end gap-3 border-t pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.history.back()}
            className="h-10 cursor-pointer rounded-xl px-5 transition-colors"
          >
            <I18n>Cancel</I18n>
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 cursor-pointer rounded-xl px-6 font-semibold shadow-sm transition-all"
          >
            {isSubmitting ? "Saving" : <I18n>Save Gallery</I18n>}
          </Button>
        </div>
      </div>
    </form>
  );
}
