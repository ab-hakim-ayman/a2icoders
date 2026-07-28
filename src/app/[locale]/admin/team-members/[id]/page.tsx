"use client";

import { useParams } from "next/navigation";
import { Users } from "lucide-react";
import { useTeamMember } from "@/features/team-member";
import { StateScreen } from "@/shared/components";
import { DetailEngine } from "@/shared/components/details/DetailEngine";
import { DetailEngineConfig } from "@/shared/components/details/detail-engine.types";
import { enumLabel } from "@/shared/utils/enum-label";

export default function AdminTeamMemberDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useTeamMember(id);

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading team member" compact />;
  if (error) return <StateScreen state="error" title="Failed to load team member" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Team member not found" compact />;

  const member = data.data;

  const item = {
    ...member,
    memberName: member.user.profile?.fullName || member.user.name || member.user.email,
    designation: member.user.profile?.designation || member.user.profile?.headline || "No designation",
    status: member.isVisible ? "PUBLISHED" : "DRAFT",
  };

  const config: DetailEngineConfig<typeof item> = {
    titleKey: "memberName",
    subtitleKey: "designation",
    statusKey: "status",
    headerIcon: Users,
    eyebrow: "Team Member Details",
    actions: {
      editHref: `/admin/team-members/${member.id}/edit`,
      backHref: "/admin/team-members",
    },
    mainSections: [
      {
        title: "Membership Overview",
        fields: [
          { label: "Team", key: "team.title", type: "text", gridSpan: 6, render: (rec) => rec.team.title },
          { label: "Team Type", key: "team.type", type: "text", gridSpan: 6, render: (rec) => enumLabel(rec.team.type) },
          { label: "Role", key: "role", type: "text", gridSpan: 6, render: (rec) => enumLabel(rec.role) },
          { label: "Order", key: "order", type: "text", gridSpan: 6 },
          { label: "Visible On Public Site", key: "isVisible", type: "boolean", gridSpan: 6 },
        ],
      },
      {
        title: "User Account Details",
        fields: [
          { label: "Email", key: "user.email", type: "text", gridSpan: 6, render: (rec) => rec.user.email },
          { label: "Phone", key: "user.phone", type: "text", gridSpan: 6, render: (rec) => rec.user.phone || "—" },
          { label: "Account Status", key: "user.status", type: "text", gridSpan: 6, render: (rec) => enumLabel(rec.user.status) },
          { label: "Account Role", key: "user.role", type: "text", gridSpan: 6, render: (rec) => enumLabel(rec.user.role) },
          { label: "Verified Account", key: "user.isVerified", type: "boolean", gridSpan: 6, render: (rec) => rec.user.isVerified },
        ],
      },
      {
        title: "Profile Bio",
        fields: [
          {
            label: "Bio / Summary",
            key: "user.profile.bio",
            type: "custom",
            gridSpan: 12,
            render: () => (
              <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                {member.user.profile?.bio || <span className="text-muted-foreground/40 italic">No bio available</span>}
              </p>
            ),
          },
        ],
      },
      {
        title: "Profile Specs",
        fields: [
          { label: "Full Name", key: "user.profile.fullName", type: "text", gridSpan: 6, render: (rec) => rec.user.profile?.fullName || "—" },
          { label: "Headline", key: "user.profile.headline", type: "text", gridSpan: 6, render: (rec) => rec.user.profile?.headline || "—" },
          { label: "Designation", key: "user.profile.designation", type: "text", gridSpan: 6, render: (rec) => rec.user.profile?.designation || "—" },
          { label: "Experience Years", key: "user.profile.experienceYears", type: "text", gridSpan: 6, render: (rec) => rec.user.profile?.experienceYears != null ? `${rec.user.profile.experienceYears} years` : "—" },
          { label: "Public Profile Status", key: "user.profile.isPublic", type: "boolean", gridSpan: 6, render: (rec) => rec.user.profile?.isPublic },
        ],
      },
    ],
    sidebarSections: [
      {
        title: "Social Links",
        fields: [
          { label: "GitHub URL", key: "user.profile.githubUrl", type: "link", render: (rec) => rec.user.profile?.githubUrl || "" },
          { label: "LinkedIn URL", key: "user.profile.linkedinUrl", type: "link", render: (rec) => rec.user.profile?.linkedinUrl || "" },
          { label: "Portfolio URL", key: "user.profile.portfolioUrl", type: "link", render: (rec) => rec.user.profile?.portfolioUrl || "" },
        ],
      },
      {
        title: "Audit Trail",
        fields: [
          { label: "Created At", key: "createdAt", type: "datetime" },
          { label: "Updated At", key: "updatedAt", type: "datetime" },
        ],
      },
    ],
    relatedSections: [
      {
        title: "Team",
        hrefPrefix: "teams",
        variant: "list",
        getRecords: (rec) => [{ id: rec.team.id, title: rec.team.title }],
      },
      {
        title: "Skills",
        hrefPrefix: "skills",
        variant: "badges",
        getRecords: (rec) => rec.user.profile?.skills?.map((sk: any) => ({ id: sk.id, title: sk.title })) || [],
      },
    ],
  };

  return <DetailEngine data={item} config={config as any} />;
}
