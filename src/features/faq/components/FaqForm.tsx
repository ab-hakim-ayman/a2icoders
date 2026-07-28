"use client";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { useCategories } from "@/features/category";
import { useFaqs } from "@/features/faq";
import { useEvents } from "@/features/event";
import { useServices } from "@/features/service";
import { MultiSelect, Select } from "@/shared/components";
import { CreateFaqSchema } from "../schemas/faq.schema";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { CreateFaqPayload, Faq } from "../types/faq.types";
import { SelectOption } from "@/shared/components/Select";

interface FaqFormProps {
  initialData?: Faq;
  onSubmit: (data: CreateFaqPayload) => Promise<void> | void;
  isSubmitting?: boolean;
  categoryOptions?: SelectOption[];
  eventOptions?: SelectOption[];
  serviceOptions?: SelectOption[];
}

export function FaqForm({
  initialData,
  onSubmit,
  isSubmitting = false,
  categoryOptions: externalCategoryOptions,
  eventOptions: externalEventOptions,
  serviceOptions: externalServiceOptions,
}: FaqFormProps) {
  const { data: categoriesData } = useCategories(
    externalCategoryOptions ? undefined : { scope: "FAQ", limit: 100 }
  );

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof CreateFaqSchema>, unknown, CreateFaqPayload>({
    resolver: zodResolver(CreateFaqSchema),
    defaultValues: {
      question: initialData?.question || "",
      answer: initialData?.answer || "",
      order: initialData?.order ?? 0,
      isFeatured: initialData?.isFeatured || false,
      status: initialData?.status ?? "DRAFT",
      categoryIds: initialData?.categories?.map((c) => c.id) || [],
      eventIds: initialData?.events?.map((e) => e.id) || [],
      serviceIds: initialData?.services?.map((s) => s.id) || [],
    },
  });

  const { data: eventsData } = useEvents(externalEventOptions ? undefined : { limit: 100 });
  const { data: servicesData } = useServices(externalServiceOptions ? undefined : { limit: 100 });

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    await handleSubmit(onSubmit)(e);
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

  const eventOptions: SelectOption[] = useMemo(() => {
    if (externalEventOptions) return externalEventOptions;
    const items = Array.isArray(eventsData)
      ? eventsData
      : (eventsData as any)?.data?.data || (eventsData as any)?.data || [];
    return Array.isArray(items)
      ? items.map((item: any) => ({ label: item.title, value: item.id }))
      : [];
  }, [externalEventOptions, eventsData]);

  const serviceOptions: SelectOption[] = useMemo(() => {
    if (externalServiceOptions) return externalServiceOptions;
    const items = Array.isArray(servicesData)
      ? servicesData
      : (servicesData as any)?.data?.data || (servicesData as any)?.data || [];
    return Array.isArray(items)
      ? items.map((item: any) => ({ label: item.title, value: item.id }))
      : [];
  }, [externalServiceOptions, servicesData]);

  return (
    <form onSubmit={onFormSubmit} className="container-custom space-y-6">
      <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-6 p-6">
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Question</I18n> *
            </label>
            <Input
              {...register("question")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
            {errors.question && (
              <p className="text-destructive text-xs font-medium">{errors.question.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Answer</I18n> *
            </label>
            <Textarea
              {...register("answer")}
              rows={5}
              className="bg-background/50 resize-none rounded-xl focus-visible:ring-1"
            />
            {errors.answer && (
              <p className="text-destructive text-xs font-medium">{errors.answer.message}</p>
            )}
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
                  <Select value={field.value} onValueChange={field.onChange} options={[
                    { label: "Draft", value: "DRAFT" },
                    { label: "Published", value: "PUBLISHED" },
                    { label: "Archived", value: "ARCHIVED" },
                  ]} />
                )}
              />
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
            </div>
          </div>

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
                  value={field.value || []}
                  onChange={field.onChange}
                  placeholder="Select Categories..."
                />
              )}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Events</I18n>
              </label>
              <Controller
                control={control}
                name="eventIds"
                render={({ field }) => (
                  <MultiSelect
                    options={eventOptions}
                    value={field.value || []}
                    onChange={field.onChange}
                    placeholder="Select Events..."
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Services</I18n>
              </label>
              <Controller
                control={control}
                name="serviceIds"
                render={({ field }) => (
                  <MultiSelect
                    options={serviceOptions}
                    value={field.value || []}
                    onChange={field.onChange}
                    placeholder="Select Services..."
                  />
                )}
              />
            </div>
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
              <I18n>Is Featured</I18n>
            </label>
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
            {isSubmitting ? "Saving" : <I18n>Save Faq</I18n>}
          </Button>
        </div>
      </div>
    </form>
  );
}
