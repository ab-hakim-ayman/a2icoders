"use client";
import { type FormEvent, useState } from "react";
import { Save } from "lucide-react";
import { MediaUploader } from "@/components/media/MediaUploader";
import type { ProfilePayload } from "../types/profile.types";
import I18n from "@/shared/components/I18n";

interface ProfileFormProps {
  initialData?: (Partial<ProfilePayload> & { id?: string }) | null;
  onSubmit: (data: ProfilePayload) => Promise<void>;
  isSubmitting: boolean;
}

const readValue = (form: FormData, key: string) => String(form.get(key) ?? "").trim();
export function ProfileForm({ initialData, onSubmit, isSubmitting }: ProfileFormProps) {
  const [avatar, setAvatar] = useState<string | null>(initialData?.avatar ?? null);
  const [coverImage, setCoverImage] = useState<string | null>(initialData?.coverImage ?? null);
  const [avatarAlt, setAvatarAlt] = useState<string | null>(null);
  const [coverImageAlt, setCoverImageAlt] = useState<string | null>(null);
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await onSubmit({
      fullName: readValue(form, "fullName") || null,
      headline: readValue(form, "headline") || null,
      bio: readValue(form, "bio") || null,
      avatar,
      coverImage,
      designation: readValue(form, "designation") || null,
      experienceYears: form.get("experienceYears") ? Number(form.get("experienceYears")) : null,
      skills: readValue(form, "skills")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      githubUrl: readValue(form, "githubUrl") || null,
      linkedinUrl: readValue(form, "linkedinUrl") || null,
      portfolioUrl: readValue(form, "portfolioUrl") || null,
      isPublic: form.get("isPublic") === "on",
      avatarAlt: avatarAlt,
      coverImageAlt: coverImageAlt,
    });
  };
  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:gap-5 lg:gap-6 md:grid-cols-2 xl:grid-cols-3">
      {" "}
      <label className="min-w-0">
        <span className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Full Name</I18n>
          </>{" "}
          *
        </span>
        <input
          name="fullName"
          defaultValue={initialData?.fullName ?? ""}
          className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>{" "}
      <label className="min-w-0">
        <span className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Headline</I18n>
          </>
        </span>
        <input
          name="headline"
          defaultValue={initialData?.headline ?? ""}
          className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>{" "}
      <label className="min-w-0 md:col-span-2">
        <span className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Bio</I18n>
          </>
        </span>
        <textarea
          name="bio"
          defaultValue={initialData?.bio ?? ""}
          className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 mt-2 block min-h-32 w-full rounded-sm border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>{" "}
      <MediaUploader
        label="Avatar"
        value={avatar}
        onChange={(value) => setAvatar(typeof value === "string" ? value : null)}
        folder="a2icoders/profiles/avatar"
        helperText="Upload Avatar"
        altText={avatarAlt ?? ""}
        onAltTextChange={(val) => setAvatarAlt(val || null)}
      />{" "}
      <MediaUploader
        label="Cover Image"
        value={coverImage}
        onChange={(value) => setCoverImage(typeof value === "string" ? value : null)}
        folder="a2icoders/profiles/cover"
        helperText="Upload Cover Image"
        altText={coverImageAlt ?? ""}
        onAltTextChange={(val) => setCoverImageAlt(val || null)}
      />{" "}
      <label className="min-w-0">
        <span className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Designation</I18n>
          </>
        </span>
        <input
          name="designation"
          defaultValue={initialData?.designation ?? ""}
          className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>{" "}
      <label className="min-w-0">
        <span className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Experience Years</I18n>
          </>
        </span>
        <input
          name="experienceYears"
          type="number"
          defaultValue={initialData?.experienceYears ?? ""}
          className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>{" "}
      <label className="min-w-0">
        <span className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Skills</I18n>
          </>
        </span>
        <input
          name="skills"
          defaultValue={initialData?.skills?.join(", ") ?? ""}
          className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>{" "}
      <label className="min-w-0">
        <span className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Github Url</I18n>
          </>
        </span>
        <input
          name="githubUrl"
          defaultValue={initialData?.githubUrl ?? ""}
          className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>{" "}
      <label className="min-w-0">
        <span className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Linkedin Url</I18n>
          </>
        </span>
        <input
          name="linkedinUrl"
          defaultValue={initialData?.linkedinUrl ?? ""}
          className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>{" "}
      <label className="min-w-0">
        <span className="text-muted-foreground block text-sm font-medium">
          <>
            <I18n>Portfolio Url</I18n>
          </>
        </span>
        <input
          name="portfolioUrl"
          defaultValue={initialData?.portfolioUrl ?? ""}
          className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 mt-2 block w-full rounded-sm border px-4 py-3 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>{" "}
      <div className="border-border bg-muted/30 grid gap-3 rounded-none sm:rounded-lg border p-4 sm:grid-cols-2 md:col-span-2">
        {" "}
        <label className="text-foreground flex items-center gap-3 text-sm">
          <input
            name="isPublic"
            type="checkbox"
            defaultChecked={initialData?.isPublic ?? false}
            className="border-border/70 text-primary focus:ring-primary/20 rounded"
          />{" "}
          <>
            <I18n>Is Featured</I18n>
          </>
        </label>{" "}
      </div>{" "}
      <div className="flex justify-end pt-2 md:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-2.5 text-sm font-medium shadow-xs transition-all hover:shadow-sm disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
        >
          <Save className="h-4 w-4" />
          {isSubmitting ? "Saving" : "Save Profile"}
        </button>
      </div>{" "}
    </form>
  );
}
