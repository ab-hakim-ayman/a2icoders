"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Save } from "lucide-react";
import type { AdminProfileRecord } from "@/features/profile";
import { QUOTE_TYPES } from "@/shared/types";
import type { QuotePayload } from "../types/quote.types";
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

interface QuoteFormProps {
  profiles: AdminProfileRecord[];
  initialData?: Partial<QuotePayload>;
  onSubmit: (data: QuotePayload) => Promise<void>;
  isSubmitting?: boolean;
}

export const QuoteFormSchema = z.object({
  title: z.string().nullable().optional(),
  quote: z.string().trim().min(20, "Quote must be at least 20 characters"),
  authorProfileId: z.string().min(1, "Select a registered company profile"),
  type: z.enum(["LEADERSHIP", "FOUNDER_MESSAGE", "VISION", "CULTURE", "GENERAL"]),
  order: z.number().int().min(0).default(0),
  isFeatured: z.boolean().default(false),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
});

type QuoteFormValues = z.infer<typeof QuoteFormSchema>;

export function QuoteForm({ profiles, initialData, onSubmit, isSubmitting }: QuoteFormProps) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<z.input<typeof QuoteFormSchema>, unknown, QuoteFormValues>({
    resolver: zodResolver(QuoteFormSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      quote: initialData?.quote ?? "",
      authorProfileId: initialData?.authorProfileId ?? "",
      type: (initialData?.type as QuoteFormValues["type"]) ?? "GENERAL",
      order: initialData?.order ?? 0,
      isFeatured: initialData?.isFeatured ?? false,
      status: (initialData?.status as QuoteFormValues["status"]) ?? "DRAFT",
    },
  });

  const selectedProfileId = watch("authorProfileId");
  const selectedProfile = profiles.find((p) => p.id === selectedProfileId) ?? null;

  const getDisplayName = (profile: AdminProfileRecord) =>
    profile.fullName || profile.user.name || profile.user.email;
  const getDisplayDesignation = (profile: AdminProfileRecord) =>
    profile.designation || profile.headline || "Company profile";
  const getInitials = (profile: AdminProfileRecord) => {
    const source = getDisplayName(profile) || "P";
    return source
      .split(/\s+/)
      .slice(0, 2)
      .map((item) => item[0]?.toUpperCase() ?? "")
      .join("");
  };

  const onFormSubmit = async (values: QuoteFormValues) => {
    await onSubmit({
      title: values.title || null,
      quote: values.quote,
      authorProfileId: values.authorProfileId,
      authorName: selectedProfile ? getDisplayName(selectedProfile) : initialData?.authorName || "",
      authorDesignation:
        initialData?.authorDesignation ||
        (selectedProfile ? getDisplayDesignation(selectedProfile) : null),
      authorCompany: initialData?.authorCompany || null,
      authorPhoto:
        initialData?.authorPhoto || selectedProfile?.avatar || selectedProfile?.user.avatar || null,
      type: values.type,
      isFeatured: values.isFeatured,
      status: values.status,
      order: values.order,
    });
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="container-custom space-y-6">
      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Title</I18n>
              </label>
              <Input
                {...register("title")}
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Type *</I18n>
              </label>
              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-border/80 bg-popover/95 rounded-sm border shadow-md backdrop-blur-sm">
                    {QUOTE_TYPES.map((type) => (
                      <SelectItem key={type} value={type} className="cursor-pointer rounded-xs">
                        <></>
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
          </div>

          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Author Profile *</I18n>
            </label>
            <Controller
              control={control}
              name="authorProfileId"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-sm">
                    <SelectValue placeholder="Select a registered person" />
                  </SelectTrigger>
                  <SelectContent className="border-border/80 bg-popover/95 max-h-80 rounded-sm border shadow-md backdrop-blur-sm">
                    {profiles.map((profile) => (
                      <SelectItem
                        key={profile.id}
                        value={profile.id}
                        className="cursor-pointer rounded-xs"
                      >
                        {getDisplayName(profile)} · {getDisplayDesignation(profile)} ·{" "}
                        {profile.user.email}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.authorProfileId && (
              <p className="text-destructive text-xs font-medium">
                {errors.authorProfileId.message}
              </p>
            )}
            <p className="text-muted-foreground mt-2 text-xs leading-6">
              <I18n>
                Author name, designation, and photo are copied from the selected company profile.
              </I18n>
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Quote *</I18n>
            </label>
              <Textarea
                {...register("quote")}
                rows={4}
                className="bg-background/50 min-h-32 resize-none rounded-sm focus-visible:ring-1"
              />
            {errors.quote && (
              <p className="text-destructive text-xs font-medium">{errors.quote.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Order</I18n>
              </label>
              <Input
                type="number"
                {...register("order")}
                className="bg-background/50 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Status *</I18n>
              </label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-sm border shadow-md backdrop-blur-sm">
                      <SelectItem value="DRAFT" className="cursor-pointer rounded-xs">
                        <>
                          <I18n>Draft</I18n>
                        </>
                      </SelectItem>
                      <SelectItem value="PUBLISHED" className="cursor-pointer rounded-xs">
                        <>
                          <I18n>Published</I18n>
                        </>
                      </SelectItem>
                      <SelectItem value="ARCHIVED" className="cursor-pointer rounded-xs">
                        <>
                          <I18n>Archived</I18n>
                        </>
                      </SelectItem>
                    </SelectContent>
                  </Select>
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
              <I18n>Featured</I18n>
            </label>
          </div>

          {selectedProfile && (
            <div className="border-border/50 bg-muted/30 space-y-3 rounded-none sm:rounded-lg border p-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="bg-muted ring-border/70 relative h-14 w-14 overflow-hidden rounded-none sm:rounded-xl ring-1">
                  {selectedProfile.avatar || selectedProfile.user.avatar ? (
                    <img
                      src={selectedProfile.avatar || selectedProfile.user.avatar || ""}
                      alt={getDisplayName(selectedProfile)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="text-muted-foreground flex h-full w-full items-center justify-center text-sm font-semibold">
                      {getInitials(selectedProfile)}
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-foreground text-sm font-semibold">
                    {getDisplayName(selectedProfile)}
                  </div>
                  <div className="text-muted-foreground mt-1 text-xs leading-6">
                    {getDisplayDesignation(selectedProfile)} · {selectedProfile.user.email}
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 pt-4">
        {Object.keys(errors).length > 0 && (
          <Alert
            variant="destructive"
            className="border-destructive/20 bg-destructive/10 rounded-md"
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
            <Save className="mr-2 h-4 w-4" />
            {isSubmitting ? "Saving" : "Save Quote"}
          </Button>
        </div>
      </div>
    </form>
  );
}
