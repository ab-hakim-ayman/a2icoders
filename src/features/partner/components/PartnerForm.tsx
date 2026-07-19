"use client";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { CreatePartnerSchema } from "../schemas/partner.schema";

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
import I18n from "@/shared/components/I18n";
import { Partner, CreatePartnerPayload } from "../types/partner.types";

interface PartnerFormProps {
  initialData?: Partner;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function PartnerForm({ initialData, onSubmit, isSubmitting = false }: PartnerFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof CreatePartnerSchema>, unknown, CreatePartnerPayload>({
    resolver: zodResolver(CreatePartnerSchema),
    defaultValues: {
      title: initialData?.title || "",
      logo: initialData?.logo || "",
      website: initialData?.website || null,
      shortDesc: initialData?.shortDesc || null,
      type: initialData?.type || "ALLIANCE",
      order: initialData?.order ?? 0,
      isFeatured: initialData?.isFeatured || false,
      status: initialData?.status ?? "DRAFT",
      logoAlt: undefined,
    },
  });

  const onFormSubmit = async (data: CreatePartnerPayload) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="container-custom space-y-6">
      <Card className="border-border bg-card rounded-lg shadow-sm">
        <CardContent className="space-y-6 lg:space-y-8 p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground text-sm font-semibold tracking-wide">
                <I18n>Title</I18n> *
              </label>
              <Input
                {...register("title")}
                className="bg-input h-11 rounded-sm focus-visible:ring-1"
              />
              {errors.title && (
                <p className="text-destructive text-xs font-medium">{errors.title.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground text-sm font-semibold tracking-wide">
                <I18n>Type</I18n> *
              </label>
              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border bg-input h-11 rounded-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border bg-popover rounded-lg border shadow-md">
                      <SelectItem value="TECHNOLOGY" className="cursor-pointer rounded-sm">
                        <I18n>Technology</I18n>
                      </SelectItem>
                      <SelectItem value="RESELLER" className="cursor-pointer rounded-sm">
                        <I18n>Reseller</I18n>
                      </SelectItem>
                      <SelectItem value="ALLIANCE" className="cursor-pointer rounded-sm">
                        <I18n>Alliance</I18n>
                      </SelectItem>
                      <SelectItem value="AFFILIATE" className="cursor-pointer rounded-sm">
                        <I18n>Affiliate</I18n>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.type && (
                <p className="text-destructive text-xs font-medium">{errors.type.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground text-sm font-semibold tracking-wide">
                <I18n>Website</I18n>
              </label>
              <Input
                {...register("website")}
                className="bg-input h-11 rounded-sm focus-visible:ring-1"
                placeholder="https://example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground text-sm font-semibold tracking-wide">
                <I18n>Order</I18n>
              </label>
              <Input
                type="number"
                {...register("order", { valueAsNumber: true })}
                className="bg-input h-11 rounded-sm focus-visible:ring-1"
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
              className="bg-input resize-none rounded-sm focus-visible:ring-1"
              placeholder="Brief description of the partnership..."
            />
          </div>

          <Controller
            control={control}
            name="logo"
            render={({ field }) => (
              <MediaUploader
                label={"Logo"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : "")}
                folder="a2icoders/partners"
                helperText={"Logo Helper"}
                altText=""
                onAltTextChange={(val) => {
                  field.onChange(field.value);
                }}
              />
            )}
          />
          {errors.logo && (
            <p className="text-destructive text-xs font-medium">{errors.logo.message}</p>
          )}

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
            <label className="text-foreground text-sm font-semibold tracking-wide">
              <I18n>Status</I18n> *
            </label>
            <Controller
              control={control}
              name="status"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="border-border bg-input h-11 rounded-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-popover rounded-lg border shadow-md">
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
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => window.history.back()}
          className="border-border h-10 cursor-pointer rounded-md px-5 shadow-sm transition-colors"
        >
          <I18n>Cancel</I18n>
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 cursor-pointer rounded-md px-6 font-semibold shadow-sm transition-all"
        >
          {isSubmitting ? "Saving" : <I18n>Save Partner</I18n>}
        </Button>
      </div>
    </form>
  );
}
