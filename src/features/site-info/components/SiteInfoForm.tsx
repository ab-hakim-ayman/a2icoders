"use client";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { SiteInfoSchema } from "../schemas/site-info.schema";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import I18n from "@/shared/components/I18n";
import { SiteInfoRecord, SiteInfoPayload } from "../types/site-info.types";

interface SiteInfoFormProps {
  initialData?: SiteInfoRecord | null;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function SiteInfoForm({ initialData, onSubmit, isSubmitting = false }: SiteInfoFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof SiteInfoSchema>, unknown, SiteInfoPayload>({
    resolver: zodResolver(SiteInfoSchema),
    defaultValues: {
      siteTitle: initialData?.siteTitle || "",
      companyTitle: initialData?.companyTitle || "",
      tagline: initialData?.tagline || null,
      shortDesc: initialData?.shortDesc || null,
      siteUrl: initialData?.siteUrl || null,
      logo: initialData?.logo || null,
      darkLogo: initialData?.darkLogo || null,
      favicon: initialData?.favicon || null,
      ogImage: initialData?.ogImage || null,
      email: initialData?.email || null,
      phone: initialData?.phone || null,
      address: initialData?.address || null,
      mapEmbedUrl: initialData?.mapEmbedUrl || null,
      officeHours: initialData?.officeHours || null,
      linkedin: initialData?.linkedin || null,
      github: initialData?.github || null,
      youtube: initialData?.youtube || null,
      behance: initialData?.behance || null,
      facebook: initialData?.facebook || null,
      seoTitle: initialData?.seoTitle || null,
      seoDescription: initialData?.seoDescription || null,
      seoKeywords: initialData?.seoKeywords || [],
      primaryColor: initialData?.primaryColor || null,
      secondaryColor: initialData?.secondaryColor || null,
      businessType: initialData?.businessType || null,
      foundedYear: initialData?.foundedYear ?? null,
      copyrightText: initialData?.copyrightText || null,
      privacyPolicyUrl: initialData?.privacyPolicyUrl || null,
      termsUrl: initialData?.termsUrl || null,
      logoAlt: undefined,
      darkLogoAlt: undefined,
      faviconAlt: undefined,
      ogImageAlt: undefined,
    },
  });

  const onFormSubmit = async (data: SiteInfoPayload) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="container-custom space-y-6">
      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Site Title</I18n> *
              </label>
              <Input
                {...register("siteTitle")}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
              {errors.siteTitle && (
                <p className="text-destructive text-xs font-medium">{errors.siteTitle.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Company Title</I18n> *
              </label>
              <Input
                {...register("companyTitle")}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
              {errors.companyTitle && (
                <p className="text-destructive text-xs font-medium">
                  {errors.companyTitle.message}
                </p>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Tagline</I18n>
            </label>
            <Input
              {...register("tagline")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Short Desc</I18n>
            </label>
            <Textarea
              {...register("shortDesc")}
              rows={4}
              className="bg-background/50 resize-none rounded-xl focus-visible:ring-1"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
          <Controller
            control={control}
            name="logo"
            render={({ field }) => (
              <MediaUploader
                label={"Logo"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/site-info/logo"
                helperText={"Logo Helper"}
                altText=""
                onAltTextChange={(val) => setValue("logoAlt", val || null)}
              />
            )}
          />
          <Controller
            control={control}
            name="darkLogo"
            render={({ field }) => (
              <MediaUploader
                label={"Dark Logo"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/site-info/logo-dark"
                helperText={"Dark Logo Helper"}
                altText=""
                onAltTextChange={(val) => setValue("darkLogoAlt", val || null)}
              />
            )}
          />
          <Controller
            control={control}
            name="favicon"
            render={({ field }) => (
              <MediaUploader
                label={"Favicon"}
                value={typeof field.value === "string" ? field.value : null}
                onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                folder="a2icoders/site-info/favicon"
                helperText={"Favicon Helper"}
                altText=""
                onAltTextChange={(val) => setValue("faviconAlt", val || null)}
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
                folder="a2icoders/site-info/og"
                helperText={"Og Image Helper"}
                altText=""
                onAltTextChange={(val) => setValue("ogImageAlt", val || null)}
              />
            )}
          />
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Email</I18n>
            </label>
            <Input
              type="email"
              {...register("email")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Phone</I18n>
            </label>
            <Input
              {...register("phone")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Site Url</I18n>
            </label>
            <Input
              {...register("siteUrl")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Office Hours</I18n>
            </label>
            <Input
              {...register("officeHours")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Address</I18n>
            </label>
            <Textarea
              {...register("address")}
              rows={3}
              className="bg-background/50 resize-none rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Map Embed Url</I18n>
            </label>
            <Input
              {...register("mapEmbedUrl")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/60 rounded-xl border shadow-sm backdrop-blur-xs">
        <CardContent className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Linkedin</I18n>
            </label>
            <Input
              {...register("linkedin")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Github</I18n>
            </label>
            <Input
              {...register("github")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Youtube</I18n>
            </label>
            <Input
              {...register("youtube")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Behance</I18n>
            </label>
            <Input
              {...register("behance")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Facebook</I18n>
            </label>
            <Input
              {...register("facebook")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/60 rounded-xl border shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-4 p-6">
          <h3 className="text-foreground border-border/50 border-b pb-2 text-base font-bold">
            <I18n>Seo</I18n>
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
                <I18n>Business Type</I18n>
              </label>
              <Input
                {...register("businessType")}
                className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Seo Description</I18n>
              </label>
              <Textarea
                {...register("seoDescription")}
                rows={3}
                className="bg-background/50 resize-none rounded-xl focus-visible:ring-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/60 rounded-xl border shadow-sm backdrop-blur-xs">
        <CardContent className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Primary Color</I18n>
            </label>
            <Input
              {...register("primaryColor")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              placeholder="rgb(15 23 42)"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Secondary Color</I18n>
            </label>
            <Input
              {...register("secondaryColor")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              placeholder="rgb(37 99 235)"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Founded Year</I18n>
            </label>
            <Input
              type="number"
              {...register("foundedYear")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
              min={1800}
              max={3000}
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Copyright Text</I18n>
            </label>
            <Input
              {...register("copyrightText")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Privacy Policy Url</I18n>
            </label>
            <Input
              {...register("privacyPolicyUrl")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground/90 text-sm font-semibold tracking-wide">
              <I18n>Terms Url</I18n>
            </label>
            <Input
              {...register("termsUrl")}
              className="bg-background/50 h-11 rounded-xl focus-visible:ring-1"
            />
          </div>
        </CardContent>
      </Card>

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
          {isSubmitting ? "Saving" : "Save"}
        </Button>
      </div>
    </form>
  );
}
