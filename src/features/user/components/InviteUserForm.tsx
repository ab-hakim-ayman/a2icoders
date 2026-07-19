"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { InviteUserSchema } from "../schemas/user.schema";
import { USER_ROLES } from "@/shared/types";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 md:space-y-6 xl:space-y-8 3xl:space-y-10 5xl:space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-8 gap-4 md:gap-6 xl:gap-8 3xl:gap-10 5xl:gap-12">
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
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="border-border/70 bg-background/45 h-11 rounded-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-lg border shadow-md backdrop-blur-sm">
                  {USER_ROLES.map((role) => (
                    <SelectItem key={role} value={role} className="cursor-pointer rounded-sm">
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
