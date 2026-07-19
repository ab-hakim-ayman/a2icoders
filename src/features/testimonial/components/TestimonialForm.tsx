"use client";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { CreateTestimonialSchema } from "../schemas/testimonial.schema";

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
import { AlertCircle, Star } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { Testimonial, CreateTestimonialPayload } from "../types/testimonial.types";

interface TestimonialFormProps {
  initialData?: Testimonial;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function TestimonialForm({
  initialData,
  onSubmit,
  isSubmitting = false,
}: TestimonialFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.input<typeof CreateTestimonialSchema>, unknown, CreateTestimonialPayload>({
    resolver: zodResolver(CreateTestimonialSchema),
    defaultValues: {
      authorName: initialData?.authorName || "",
      authorPosition: initialData?.authorPosition || "",
      message: initialData?.message || "",
      rating: initialData?.rating || 5,
      authorImage: initialData?.authorImage || null,
      source: initialData?.source || "ADMIN",
      email: initialData?.email || "",
      status: initialData?.status || "DRAFT",
      isFeatured: initialData?.isFeatured || false,
      order: initialData?.order || 0,
      submittedAt: initialData?.submittedAt
        ? new Date(initialData.submittedAt).toISOString()
        : null,
      consentAt: initialData?.consentAt ? new Date(initialData.consentAt).toISOString() : null,
      type: initialData?.type || "CLIENT",
      clientId: initialData?.clientId || "",
      employeeId: initialData?.employeeId || "",
      authorImageAlt: undefined,
    },
  });

  const currentRating = watch("rating") ?? 5;
  const testimonialType = watch("type");

  const onFormSubmit = async (data: CreateTestimonialPayload) => {
    const payload = {
      ...data,
      clientId: data.clientId || null,
      employeeId: data.type === "EMPLOYEE" ? data.employeeId : null,
    };
    await onSubmit(payload);
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="container-custom space-y-5 md:space-y-6 xl:space-y-8"
    >
      <Card className="border-border/50 bg-card/60 rounded-lg shadow-sm">
        <CardContent className="space-y-5 p-5 md:space-y-6 md:p-6 xl:p-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:gap-8">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Author Name</I18n> *
              </label>
              <Input
                {...register("authorName")}
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
              />
              {errors.authorName && (
                <p className="text-destructive text-xs font-medium">{errors.authorName.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Author Position</I18n> *
              </label>
              <Input
                {...register("authorPosition")}
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
              />
              {errors.authorPosition && (
                <p className="text-destructive text-xs font-medium">
                  {errors.authorPosition.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Message</I18n> *
            </label>
            <Textarea
              {...register("message")}
              rows={4}
              className="bg-background/50 resize-none rounded-sm focus-visible:ring-1"
            />
            {errors.message && (
              <p className="text-destructive text-xs font-medium">{errors.message.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:gap-8">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Rating</I18n>
              </label>
              <div className="flex gap-1 pt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setValue("rating", star, { shouldValidate: true })}
                    className="rounded-md transition-colors"
                  >
                    <Star
                      className={`h-6 w-6 ${star <= currentRating ? "fill-warning text-warning" : "text-muted-foreground/30"}`}
                    />
                  </button>
                ))}
              </div>
              {errors.rating && (
                <p className="text-destructive text-xs font-medium">{errors.rating.message}</p>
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

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:gap-8">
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
                    <SelectContent className="border-border/80 bg-popover/95 rounded-md border shadow-md backdrop-blur-sm">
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

            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Type</I18n>
              </label>
              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-md border shadow-md backdrop-blur-sm">
                      <SelectItem value="CLIENT" className="cursor-pointer rounded-sm">
                        <I18n>Client</I18n>
                      </SelectItem>
                      <SelectItem value="EMPLOYEE" className="cursor-pointer rounded-sm">
                        <I18n>Employee</I18n>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:gap-8">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Source</I18n>
              </label>
              <Controller
                control={control}
                name="source"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-md border shadow-md backdrop-blur-sm">
                      <SelectItem value="ADMIN" className="cursor-pointer rounded-sm">
                        <I18n>Admin Source</I18n>
                      </SelectItem>
                      <SelectItem value="REQUEST_LINK" className="cursor-pointer rounded-sm">
                        <I18n>Request Link Source</I18n>
                      </SelectItem>
                      <SelectItem value="PUBLIC_FORM" className="cursor-pointer rounded-sm">
                        <I18n>Public Form Source</I18n>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Email</I18n>
              </label>
              <Input
                type="email"
                {...register("email")}
                placeholder="email@example.com"
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
          </div>

          {testimonialType === "CLIENT" ? (
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Client Id</I18n>
              </label>
              <Input
                {...register("clientId")}
                placeholder="Client Id Placeholder"
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Employee Id</I18n> *
              </label>
              <Input
                {...register("employeeId")}
                placeholder="Employee Id Placeholder"
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
              />
              {errors.employeeId && (
                <p className="text-destructive text-xs font-medium">{errors.employeeId.message}</p>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:gap-8">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Submitted At</I18n>
              </label>
              <Input
                type="datetime-local"
                {...register("submittedAt")}
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Consent At</I18n>
              </label>
              <Input
                type="datetime-local"
                {...register("consentAt")}
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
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
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/60 rounded-lg shadow-sm">
        <CardContent className="p-5 md:p-6">
          <Controller
            control={control}
            name="authorImage"
            render={({ field }) => (
              <MediaUploader
                label={"Author Image"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/testimonials"
                helperText={"Upload Author Image"}
                altText={watch("authorImageAlt") ?? ""}
                onAltTextChange={(val) => setValue("authorImageAlt", val || null)}
              />
            )}
          />
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 pt-4 md:pt-5">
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

        <div className="border-border/50 flex justify-end gap-3 border-t pt-4 md:pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.history.back()}
            className="border-border/80 h-10 cursor-pointer rounded-md px-5 shadow-sm transition-colors"
          >
            <I18n>Cancel</I18n>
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
