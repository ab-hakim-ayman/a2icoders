"use client";
import { usePublishedTeams } from "@/features/team";
import { useUsers } from "@/features/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import type { z } from "zod";
import { CreateTeamMemberSchema, TEAM_MEMBER_ROLES } from "../schemas/team-member.schema";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { AlertCircle } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { CreateTeamMemberPayload, TeamMember } from "../types/team-member.types";

interface TeamMemberFormProps {
  initialData?: TeamMember;
  onSubmit: (data: CreateTeamMemberPayload) => Promise<void>;
  isSubmitting?: boolean;
}

function userLabel(user: any) {
  const fullName = user.profile?.fullName || user.name || user.email;
  const parts = [user.profile?.designation, user.profile?.department].filter(Boolean);
  return parts.length > 0 ? `${fullName} — ${parts.join(" · ")}` : fullName;
}

export function TeamMemberForm({
  initialData,
  onSubmit,
  isSubmitting = false,
}: TeamMemberFormProps) {
  const { data: teamsData } = usePublishedTeams({ limit: 100 });
  const { data: usersData } = useUsers({ page: 1, limit: 100, status: "ACTIVE" as any });

  const teams = teamsData?.data || [];
  const users = usersData?.data?.data || [];

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof CreateTeamMemberSchema>, unknown, CreateTeamMemberPayload>({
    resolver: zodResolver(CreateTeamMemberSchema),
    defaultValues: {
      teamId: initialData?.teamId || "",
      userId: initialData?.userId || "",
      role: initialData?.role || "MEMBER",
      order: initialData?.order ?? 0,
      isVisible: initialData?.isVisible ?? true,
    },
  });

  const onFormSubmit = async (data: CreateTeamMemberPayload) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="mx-auto max-w-3xl space-y-6">
      <Card className="border-border/50 bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
        <CardContent className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Team Id</I18n> *
              </label>
              <Controller
                control={control}
                name="teamId"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-xl">
                      <SelectValue placeholder={"Select Category"} />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                      {teams.map((team) => (
                        <SelectItem
                          key={team.id}
                          value={team.id}
                          className="cursor-pointer rounded-lg"
                        >
                          {team.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.teamId && (
                <p className="text-destructive text-xs font-medium">{errors.teamId.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>User Id</I18n> *
              </label>
              <Controller
                control={control}
                name="userId"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-xl">
                      <SelectValue placeholder={"Select Category"} />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 max-h-60 rounded-xl border shadow-md backdrop-blur-sm">
                      {users.map((user) => (
                        <SelectItem
                          key={user.id}
                          value={user.id}
                          className="cursor-pointer rounded-lg"
                        >
                          {userLabel(user)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.userId && (
                <p className="text-destructive text-xs font-medium">{errors.userId.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground/90 text-sm font-semibold tracking-wide">
                <I18n>Role</I18n> *
              </label>
              <Controller
                control={control}
                name="role"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="border-border/50 bg-background/50 h-11 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                      {TEAM_MEMBER_ROLES.map((role) => (
                        <SelectItem key={role} value={role} className="cursor-pointer rounded-lg">
                          {role
                            .split("_")
                            .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
                            .join(" ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.role && (
                <p className="text-destructive text-xs font-medium">{errors.role.message}</p>
              )}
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
              {errors.order && (
                <p className="text-destructive text-xs font-medium">{errors.order.message}</p>
              )}
            </div>
          </div>

          <div className="border-border/50 flex items-center gap-3 border-y py-2">
            <Controller
              control={control}
              name="isVisible"
              render={({ field }) => (
                <Switch id="isVisible" checked={field.value} onCheckedChange={field.onChange} />
              )}
            />
            <label
              htmlFor="isVisible"
              className="text-foreground cursor-pointer text-sm font-medium select-none"
            >
              <I18n>Is Visible</I18n>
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
      </div>
    </form>
  );
}
