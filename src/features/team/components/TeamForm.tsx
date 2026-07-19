"use client";
import { useEffect } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { CreateTeamSchema, TEAM_TYPES } from "../schemas/team.schema";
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
import { Team, CreateTeamPayload } from "../types/team.types";

interface TeamFormProps {
  initialData?: Team;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function TeamForm({ initialData, onSubmit, isSubmitting = false }: TeamFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof CreateTeamSchema>, unknown, CreateTeamPayload>({
    resolver: zodResolver(CreateTeamSchema),
    defaultValues: {
      title: initialData?.title || "",
      slug: initialData?.slug || "",
      shortDesc: initialData?.shortDesc || null,
      contentJson: initialData?.contentJson ?? null,
      heroImage: initialData?.heroImage || null,
      ogImage: initialData?.ogImage || null,
      type: initialData?.type || "DEPARTMENT",
      order: initialData?.order ?? 0,
      status: initialData?.status || "DRAFT",
      heroImageAlt: null,
      ogImageAlt: null,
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
  const heroImageAlt = useWatch({ control, name: "heroImageAlt" });
  const ogImageAlt = useWatch({ control, name: "ogImageAlt" });

  useEffect(() => {
    if (!initialData && titleValue) {
      setValue("slug", generateSlug(titleValue), { shouldValidate: true });
    }
  }, [titleValue, setValue, initialData]);

  const onFormSubmit = async (data: CreateTeamPayload) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="container-custom mx-auto space-y-6 md:space-y-8 3xl:space-y-10 5xl:space-y-12">
      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:gap-8 3xl:gap-10 5xl:gap-12">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Title</I18n> *
              </label>
              <Input
                {...register("title")}
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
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
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
              />
              {errors.slug && (
                <p className="text-destructive text-xs font-medium">{errors.slug.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:gap-8 3xl:gap-10 5xl:gap-12">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Type</I18n> *
              </label>
              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-lg border shadow-md backdrop-blur-sm">
                      {TEAM_TYPES.map((t) => (
                        <SelectItem key={t} value={t} className="cursor-pointer rounded-md">
                          {t
                            .split("_")
                            .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
                            .join(" ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.type && (
                <p className="text-destructive text-xs font-medium">{errors.type.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Order</I18n>
              </label>
              <Input
                type="number"
                {...register("order", { valueAsNumber: true })}
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:gap-8 3xl:gap-10 5xl:gap-12">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Status</I18n> *
              </label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-lg border shadow-md backdrop-blur-sm">
                      <SelectItem value="DRAFT" className="cursor-pointer rounded-md">
                        <I18n>Draft</I18n>
                      </SelectItem>
                      <SelectItem value="PUBLISHED" className="cursor-pointer rounded-md">
                        <I18n>Published</I18n>
                      </SelectItem>
                      <SelectItem value="ARCHIVED" className="cursor-pointer rounded-md">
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
              <I18n>Short Desc</I18n>
            </label>
            <Textarea
              {...register("shortDesc")}
              rows={3}
              className="bg-background/50 resize-none rounded-sm focus-visible:ring-1"
            />
          </div>

          <div className="border-border/50 space-y-2 border-t pt-5">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Content Required</I18n>
            </label>
            <div className="border-border/50 bg-background/20 overflow-hidden rounded-none sm:rounded-xl border p-1">
              <Controller
                control={control}
                name="contentJson"
                render={({ field }) => (
                  <ContentEditor
                    variant="team"
                    value={field.value as RichContentDocument | null | undefined}
                    onChange={(json: RichContentDocument) => field.onChange(json)}
                  />
                )}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 xl:gap-8 3xl:gap-10 5xl:gap-12">
          <Controller
            control={control}
            name="heroImage"
            render={({ field }) => (
              <MediaUploader
                label={"Hero Image"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/teams"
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
                label={"Og Image"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/teams"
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
            className="border-border/80 h-10 cursor-pointer rounded-xl px-5 shadow-sm transition-colors"
          >
            <I18n>Cancel</I18n>
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 cursor-pointer rounded-xl px-6 font-semibold shadow-sm transition-all"
          >
            {isSubmitting ? "Saving" : <I18n>Save Team</I18n>}
          </Button>
        </div>
      </div>
    </form>
  );
}
