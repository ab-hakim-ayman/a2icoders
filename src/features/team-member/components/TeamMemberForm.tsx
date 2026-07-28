"use client";

import { useMemo } from "react";
import { FormEngine } from "@/shared/components/forms/FormEngine";
import { FormEngineConfig } from "@/shared/components/forms/form-engine.types";
import { CreateTeamMemberSchema, TEAM_MEMBER_ROLES } from "../schemas/team-member.schema";
import { CreateTeamMemberPayload, TeamMember } from "../types/team-member.types";
import { usePublishedTeams } from "@/features/team";
import { useUsers } from "@/features/user";

interface TeamMemberFormProps {
  initialData?: TeamMember;
  onSubmit: (data: CreateTeamMemberPayload) => Promise<void>;
  isSubmitting?: boolean;
  [key: string]: any;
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

  const teamOptions = useMemo(() => {
    return teams.map((team) => ({ label: team.title, value: team.id }));
  }, [teams]);

  const userOptions = useMemo(() => {
    return users.map((user) => ({ label: userLabel(user), value: user.id }));
  }, [users]);

  const roleOptions = useMemo(() => {
    return TEAM_MEMBER_ROLES.map((role) => ({
      label: role.split("_").map((word) => word.charAt(0) + word.slice(1).toLowerCase()).join(" "),
      value: role,
    }));
  }, []);

  const config: FormEngineConfig<CreateTeamMemberPayload> = {
    sections: [
      {
        title: "Basic Details",
        fields: [
          { name: "teamId", label: "Team", type: "select", required: true, options: teamOptions, placeholder: "Select Team", gridSpan: 6 },
          { name: "userId", label: "User", type: "select", required: true, options: userOptions, placeholder: "Select User", gridSpan: 6 },
          { name: "role", label: "Role", type: "select", required: true, options: roleOptions, gridSpan: 6 },
          { name: "order", label: "Order", type: "number", gridSpan: 6 },
          { name: "isVisible", label: "Is Visible", type: "switch", gridSpan: 12 },
        ],
      },
    ],
  };

  const formattedDefaults = useMemo(() => {
    if (!initialData) return undefined;
    return {
      ...initialData,
    };
  }, [initialData]);

  return (
    <FormEngine
      schema={CreateTeamMemberSchema}
      config={config}
      defaultValues={formattedDefaults as any}
      onSubmit={onSubmit}
      isSubmitting={isSubmitting}
      submitText="Save"
      folderPrefix="a2icoders"
    />
  );
}
