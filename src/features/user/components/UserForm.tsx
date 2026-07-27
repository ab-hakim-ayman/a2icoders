"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { MediaUploader } from "@/components/media/MediaUploader";
import { CreateUserSchema, UpdateUserSchema } from "../schemas/user.schema";
import { ACCOUNT_STATUSES, USER_ROLES } from "@/shared/types";
import { enumLabel } from "@/shared/utils/enum-label";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/shared/components/Select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { CreateUserPayload, UpdateUserPayload, UserRecord } from "../types/user.types";

interface UserFormProps {
  initialData?: Partial<UserRecord>;
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function UserForm({
  initialData,
  onSubmit,
  isSubmitting = false,
  mode = "create",
  submitLabel,
}: UserFormProps) {
  const schema = mode === "create" ? CreateUserSchema : UpdateUserSchema;

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.input<typeof schema>, unknown, CreateUserPayload | UpdateUserPayload>({
    resolver: zodResolver(schema),
    defaultValues: {
      ...(mode === "create" ? { email: initialData?.email || "", password: null } : {}),
      name: initialData?.name || null,
      phone: initialData?.phone || null,
      role: initialData?.role || "EMPLOYEE",
      status: initialData?.status || "INVITED",
      avatar: initialData?.avatar || null,
      profile: {
        fullName: initialData?.profile?.fullName || null,
        headline: initialData?.profile?.headline || null,
        bio: initialData?.profile?.bio || null,
        avatar: initialData?.avatar || null,
        coverImage: initialData?.profile?.coverImage || null,
        designation: initialData?.profile?.designation || null,
        experienceYears: initialData?.profile?.experienceYears || null,
        skills: initialData?.profile?.skills?.map((s) => s.title) || [],
        githubUrl: initialData?.profile?.githubUrl || null,
        linkedinUrl: initialData?.profile?.linkedinUrl || null,
        portfolioUrl: initialData?.profile?.portfolioUrl || null,
        isPublic: initialData?.profile?.isPublic || false,
      },
    } as any,
  });

  const onFormSubmit = async (data: any) => {
    const skillsRaw = data.profile?.skills || [];
    const skillsArray = Array.isArray(skillsRaw)
      ? skillsRaw
      : String(skillsRaw)
          .split(",")
          .map((s: string) => s.trim())
          .filter(Boolean);
    const payload = {
      ...data,
      profile: data.profile
        ? {
            ...data.profile,
            skills: skillsArray,
          }
        : undefined,
    };
    await onSubmit(payload);
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="container-custom 3xl:space-y-12 5xl:space-y-14 mx-auto space-y-6 md:space-y-8 xl:space-y-10"
    >
      <Card className="border-border bg-card/60 rounded-xl shadow-xs backdrop-blur-xs">
        <CardContent className="3xl:space-y-12 5xl:space-y-14 3xl:p-12 space-y-6 p-6 md:space-y-8 md:p-8 xl:space-y-10 xl:p-10">
          <div className="3xl:grid-cols-5 5xl:grid-cols-8 3xl:gap-10 5xl:gap-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">
            {mode === "create" ? (
              <div className="space-y-2">
                <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                  <>
                    <I18n>Email</I18n>
                  </>{" "}
                  *
                </label>
                <Input
                  {...register("email" as any)}
                  type="email"
                  className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
                />
                {(errors as any).email && (
                  <p className="text-destructive text-xs font-medium">
                    {(errors as any).email.message}
                  </p>
                )}
              </div>
            ) : (
              <div className="border-border bg-muted/50 text-muted-foreground rounded-none border p-4 text-sm sm:rounded-md md:col-span-2">
                <I18n>
                  Email and password are handled through the invite and reset flows, so the edit
                  workspace focuses on access and profile details.
                </I18n>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Name</I18n>
                </>
              </label>
              <Input
                {...register("name" as any)}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Phone</I18n>
                </>
              </label>
              <Input
                {...register("phone" as any)}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Role</I18n>
                </>{" "}
                *
              </label>
              <Controller
                control={control}
                name={"role" as any}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange} options={USER_ROLES.map((role) => ({ label: enumLabel(role), value: role }))} />
                )}
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Status</I18n>
                </>{" "}
                *
              </label>
              <Controller
                control={control}
                name={"status" as any}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange} options={ACCOUNT_STATUSES.map((status) => ({ label: enumLabel(status), value: status }))} />
                )}
              />
            </div>
            {mode === "create" && (
              <div className="space-y-2">
                <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                  <>
                    <I18n>Password</I18n>
                  </>
                </label>
                <Input
                  {...register("password" as any)}
                  type="password"
                  className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
                />
                {(errors as any).password && (
                  <p className="text-destructive text-xs font-medium">
                    {(errors as any).password.message}
                  </p>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border bg-card/60 rounded-xl shadow-xs backdrop-blur-xs">
        <CardContent className="3xl:space-y-12 5xl:space-y-14 3xl:p-12 space-y-6 p-6 md:space-y-8 md:p-8 xl:space-y-10 xl:p-10">
          <div className="3xl:grid-cols-5 5xl:grid-cols-8 3xl:gap-10 5xl:gap-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Full Name</I18n>
                </>
              </label>
              <Input
                {...register("profile.fullName" as any)}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Headline</I18n>
                </>
              </label>
              <Input
                {...register("profile.headline" as any)}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-foreground/85 text-sm font-semibold tracking-wide">
              <>
                <I18n>Bio</I18n>
              </>
            </label>
            <Textarea
              {...register("profile.bio" as any)}
              rows={4}
              className="bg-background/45 resize-none rounded-sm focus-visible:ring-1"
            />
          </div>

          <div className="3xl:grid-cols-5 5xl:grid-cols-8 3xl:gap-10 5xl:gap-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Avatar</I18n>
                </>
              </label>
              <Controller
                control={control}
                name={"avatar" as any}
                render={({ field }) => (
                  <MediaUploader
                    label="Avatar"
                    value={typeof field.value === "string" ? field.value : null}
                    onChange={(value) => {
                      field.onChange(typeof value === "string" ? value : null);
                      setValue("profile.avatar" as any, typeof value === "string" ? value : null);
                    }}
                    folder="a2icoders/users/avatar"
                    helperText="Upload the user account avatar."
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Cover Image</I18n>
                </>
              </label>
              <Controller
                control={control}
                name={"profile.coverImage" as any}
                render={({ field }) => (
                  <MediaUploader
                    label="Cover Image"
                    value={typeof field.value === "string" ? field.value : null}
                    onChange={(value) => field.onChange(typeof value === "string" ? value : null)}
                    folder="a2icoders/profiles/cover"
                    helperText="Upload the public profile cover image."
                  />
                )}
              />
            </div>
          </div>

          <div className="3xl:grid-cols-5 5xl:grid-cols-8 3xl:gap-10 5xl:gap-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Designation</I18n>
                </>
              </label>
              <Input
                {...register("profile.designation" as any)}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Experience Years</I18n>
                </>
              </label>
              <Input
                type="number"
                {...register("profile.experienceYears" as any, { valueAsNumber: true })}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-foreground/85 text-sm font-semibold tracking-wide">
              <>
                <I18n>Skills</I18n>
              </>
            </label>
            <Controller
              control={control}
              name={"profile.skills" as any}
              render={({ field }) => (
                <Input
                  value={Array.isArray(field.value) ? field.value.join(", ") : ""}
                  onChange={(e) =>
                    field.onChange(
                      e.target.value
                        .split(",")
                        .map((s: string) => s.trim())
                        .filter(Boolean)
                    )
                  }
                  className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
                  placeholder="React, TypeScript, Node.js"
                />
              )}
            />
          </div>

          <div className="3xl:grid-cols-5 5xl:grid-cols-8 3xl:gap-10 5xl:gap-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Github Url</I18n>
                </>
              </label>
              <Input
                {...register("profile.githubUrl" as any)}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Linkedin Url</I18n>
                </>
              </label>
              <Input
                {...register("profile.linkedinUrl" as any)}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="3xl:grid-cols-5 5xl:grid-cols-8 3xl:gap-10 5xl:gap-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">
            <div className="space-y-2">
              <label className="text-foreground/85 text-sm font-semibold tracking-wide">
                <>
                  <I18n>Portfolio Url</I18n>
                </>
              </label>
              <Input
                {...register("profile.portfolioUrl" as any)}
                className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
              />
            </div>
            <div className="flex items-center gap-3 py-2">
              <Controller
                control={control}
                name={"profile.isPublic" as any}
                render={({ field }) => (
                  <Switch id="isPublic" checked={field.value} onCheckedChange={field.onChange} />
                )}
              />
              <label
                htmlFor="isPublic"
                className="text-foreground cursor-pointer text-sm font-medium select-none"
              >
                <>
                  <I18n>Is Public</I18n>
                </>
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 pt-4 md:gap-6 md:pt-6 xl:gap-8 xl:pt-8">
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

        <div className="border-border flex justify-end gap-3 border-t pt-5 md:gap-4 md:pt-6 xl:gap-6 xl:pt-8">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.history.back()}
            className="border-border h-10 cursor-pointer rounded-md px-5 shadow-xs transition-colors"
          >
            <>
              <I18n>Cancel</I18n>
            </>
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 cursor-pointer rounded-md px-6 font-semibold shadow-xs transition-all"
          >
            {isSubmitting ? "Saving" : submitLabel || "Save"}
          </Button>
        </div>
      </div>
    </form>
  );
}
