"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { CreateCategorySchema } from "../schemas/category.schema";
import { CategoryScope } from "@/shared/types/enums";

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
import { Category, CreateCategoryPayload } from "../types/category.types";

interface CategoryFormProps {
  initialData?: Category;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function CategoryForm({ initialData, onSubmit, isSubmitting = false }: CategoryFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof CreateCategorySchema>, unknown, CreateCategoryPayload>({
    resolver: zodResolver(CreateCategorySchema),
    defaultValues: {
      title: initialData?.title || "",
      slug: initialData?.slug || "",
      scope: (initialData?.scope as CategoryScope) || CategoryScope.BLOG,
      shortDesc: initialData?.shortDesc || null,
      order: initialData?.order || 0,
      status: initialData?.status || "DRAFT",
    },
  });

  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/--+/g, "-")
      .trim();

  useEffect(() => {}, []);

  const onFormSubmit = async (data: CreateCategoryPayload) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="mx-auto max-w-3xl space-y-6">
      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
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
                onChange={(e) => {
                  register("title").onChange(e);
                  if (!initialData) {
                    const slug = e.target.value
                      .toLowerCase()
                      .replace(/[^\w\s-]/g, "")
                      .replace(/\s+/g, "-")
                      .replace(/--+/g, "-")
                      .trim();
                    setValue("slug", slug, { shouldValidate: true });
                  }
                }}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
              {errors.title && (
                <p className="text-destructive text-xs font-medium">{errors.title.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Slug</I18n>
                </>{" "}
                *
              </label>
              <Input
                {...register("slug")}
                className="bg-background/50 h-11 rounded-xl font-mono focus-visible:ring-1"
              />
              {errors.slug && (
                <p className="text-destructive text-xs font-medium">{errors.slug.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Scope</I18n>
                </>{" "}
                *
              </label>
              <Controller
                control={control}
                name="scope"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                      {Object.values(CategoryScope).map((scope) => (
                        <SelectItem key={scope} value={scope} className="cursor-pointer rounded-lg">
                          {scope}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.scope && (
                <p className="text-destructive text-xs font-medium">{errors.scope.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Display Order</I18n>
                </>
              </label>
              <Input
                type="number"
                {...register("order", { valueAsNumber: true })}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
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
              className="bg-background/50 resize-none rounded-xl focus-visible:ring-1"
            />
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
            {errors.status && (
              <p className="text-destructive text-xs font-medium">{errors.status.message}</p>
            )}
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

        <div className="border-border/50 flex justify-end gap-3 border-t pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.history.back()}
            className="border-border/80 h-10 cursor-pointer rounded-xl px-5 shadow-sm transition-colors"
          >
            <>
              <I18n>Cancel</I18n>
            </>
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
