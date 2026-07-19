"use client";
import { useEffect } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { MultiSelect } from "@/shared/components";
import { CreateEventSchema } from "../schemas/event.schema";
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
import { Event, CreateEventPayload } from "../types/event.types";

interface EventFormProps {
  initialData?: Event;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function EventForm({ initialData, onSubmit, isSubmitting = false }: EventFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof CreateEventSchema>, unknown, CreateEventPayload>({
    resolver: zodResolver(CreateEventSchema),
    defaultValues: {
      title: initialData?.title || "",
      slug: initialData?.slug || "",
      shortDesc: initialData?.shortDesc || null,
      contentJson: initialData?.contentJson ?? null,
      startsAt: initialData?.startsAt ? new Date(initialData.startsAt) : new Date(),
      endsAt: initialData?.endsAt || null,
      timeZone: initialData?.timeZone || "Asia/Dhaka",
      format: initialData?.format || "OFFLINE",
      location: initialData?.location || null,
      meetingUrl: initialData?.meetingUrl || null,
      cardImage: initialData?.cardImage || null,
      heroImage: initialData?.heroImage || null,
      heroVideoUrl: initialData?.heroVideoUrl || null,
      galleryImages: initialData?.galleryImages || [],
      demoVideoUrl: initialData?.demoVideoUrl || null,
      ogImage: initialData?.ogImage || null,
      registrationUrl: initialData?.registrationUrl || null,
      registrationDeadline: initialData?.registrationDeadline || null,
      isFree: initialData?.isFree ?? true,
      capacity: initialData?.capacity || null,
      seoTitle: initialData?.seoTitle || null,
      seoDescription: initialData?.seoDescription || null,
      status: initialData?.status || "DRAFT",
      isFeatured: initialData?.isFeatured || false,
      order: initialData?.order ?? 0,
      faqIds: initialData?.faqs?.map((f: any) => f.id) || [],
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

  useEffect(() => {
    if (!initialData && titleValue) {
      setValue("slug", generateSlug(titleValue), { shouldValidate: true });
    }
  }, [titleValue, setValue, initialData]);

  const onFormSubmit = async (data: CreateEventPayload) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="container-custom space-y-6">
      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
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
                <I18n>Format</I18n> *
              </label>
              <Controller
                control={control}
                name="format"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                      <SelectItem value="OFFLINE" className="cursor-pointer rounded-lg">
                        <I18n>Offline</I18n>
                      </SelectItem>
                      <SelectItem value="ONLINE" className="cursor-pointer rounded-lg">
                        <I18n>Online</I18n>
                      </SelectItem>
                      <SelectItem value="HYBRID" className="cursor-pointer rounded-lg">
                        <I18n>Hybrid</I18n>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Starts At</I18n> *
              </label>
              <Input
                type="datetime-local"
                {...register("startsAt", { valueAsDate: true })}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
              {errors.startsAt && (
                <p className="text-destructive text-xs font-medium">{errors.startsAt.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Ends At</I18n>
              </label>
              <Input
                type="datetime-local"
                {...register("endsAt", { valueAsDate: true })}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Location</I18n>
              </label>
              <Input
                {...register("location")}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
                placeholder="e.g. Dhaka, Bangladesh"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Meeting Url</I18n>
              </label>
              <Input
                type="url"
                {...register("meetingUrl")}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
                placeholder="https://meet.google.com/..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Registration Url</I18n>
              </label>
              <Input
                type="url"
                {...register("registrationUrl")}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Capacity</I18n>
              </label>
              <Input
                type="number"
                {...register("capacity", { valueAsNumber: true })}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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

          <div className="flex items-center gap-3">
            <Controller
              control={control}
              name="isFree"
              render={({ field }) => (
                <Switch id="isFree" checked={field.value} onCheckedChange={field.onChange} />
              )}
            />
            <label
              htmlFor="isFree"
              className="text-foreground cursor-pointer text-sm font-medium select-none"
            >
              <I18n>Is Free</I18n>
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
                    variant="event"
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
        <CardContent className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
          <Controller
            control={control}
            name="cardImage"
            render={({ field }) => (
              <MediaUploader
                label={"Card Image"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/events"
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
                folder="a2icoders/events"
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
                folder="a2icoders/events"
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
                folder="a2icoders/events"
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
                folder="a2icoders/events"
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
                  folder="a2icoders/events/gallery"
                  multiple
                />
              )}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-4 p-6">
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
            {isSubmitting ? "Saving" : <I18n>Save Event</I18n>}
          </Button>
        </div>
      </div>
    </form>
  );
}
