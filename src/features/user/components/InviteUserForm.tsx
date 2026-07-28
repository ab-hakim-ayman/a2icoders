"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { InviteUserSchema } from "../schemas/user.schema";
import { USER_ROLES } from "@/shared/types";
import { enumLabel } from "@/shared/utils/enum-label";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { Send } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { InviteUserPayload } from "../types/user.types";

interface InviteUserFormProps {
  onSubmit: (data: any) => Promise<void> | void;
  [key: string]: any;
}

export function InviteUserForm({ onSubmit, isSubmitting = false }: InviteUserFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof InviteUserSchema>, unknown, InviteUserPayload>({
    resolver: zodResolver(InviteUserSchema),
    defaultValues: {
      email: "",
      role: "EMPLOYEE",
      name: null,
      phone: null,
    },
  });

  const onFormSubmit = async (data: InviteUserPayload) => {
    await onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="3xl:space-y-10 5xl:space-y-12 space-y-4 md:space-y-6 xl:space-y-8"
    >
      <div className="3xl:grid-cols-5 5xl:grid-cols-8 3xl:gap-10 5xl:gap-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">
        <div className="space-y-2">
          <label className="text-foreground/85 text-sm font-semibold tracking-wide">
            <I18n>Email *</I18n>
          </label>
          <Input
            {...register("email")}
            type="email"
            className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
          />
          {errors.email && (
            <p className="text-destructive text-xs font-medium">{errors.email.message}</p>
          )}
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
            name="role"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange} options={USER_ROLES.map((role) => ({ label: enumLabel(role), value: role }))} />
              )}
          />
        </div>
        <div className="space-y-2">
          <label className="text-foreground/85 text-sm font-semibold tracking-wide">
            <>
              <I18n>Name</I18n>
            </>
          </label>
          <Input
            {...register("name")}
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
            {...register("phone")}
            className="bg-background/45 h-11 rounded-sm focus-visible:ring-1"
          />
        </div>
      </div>

      <div className="flex justify-end pt-2 md:pt-4 xl:pt-6">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 cursor-pointer gap-2 rounded-md px-6 font-semibold shadow-xs transition-all"
        >
          <Send className="h-4 w-4" />
          {isSubmitting ? "Inviting..." : "Send invitation"}
        </Button>
      </div>
    </form>
  );
}
