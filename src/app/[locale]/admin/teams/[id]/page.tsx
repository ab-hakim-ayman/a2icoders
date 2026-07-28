"use client";

import { useParams } from "next/navigation";
import { FolderKanban } from "lucide-react";
import { useTeam } from "@/features/team";
import { StateScreen } from "@/shared/components";
import { DetailEngine } from "@/shared/components/details/DetailEngine";
import { DetailEngineConfig } from "@/shared/components/details/detail-engine.types";
import { enumLabel } from "@/shared/utils/enum-label";

function getMemberName(member: {
  user: {
    profile: { fullName: string | null } | null;
    name: string | null;
    email: string;
  };
}) {
  return member.user.profile?.fullName || member.user.name || member.user.email;
}

export default function ViewTeamPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useTeam(id);

  if (isLoading || isPending) return <StateScreen state="loading" title="Loading team" compact />;
  if (error) return <StateScreen state="error" title="Failed to load team" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Team not found" compact />;

  const team = data.data;

  const config: DetailEngineConfig<typeof team> = {
    titleKey: "title",
    subtitleKey: "shortDesc",
    statusKey: "status",
    headerIcon: FolderKanban,
    eyebrow: "Team Details",
    actions: {
      editHref: `/admin/teams/${team.id}/edit`,
      backHref: "/admin/teams",
    },
    mainSections: [
      {
        title: "Overview",
        fields: [
          { label: "Slug", key: "slug", type: "text", gridSpan: 6 },
          { label: "Type", key: "type", type: "text", gridSpan: 6, render: (rec) => enumLabel(rec.type) },
          { label: "Order", key: "order", type: "text", gridSpan: 6 },
        ],
      },
      {
        title: "Content Description",
        fields: [
          { label: "Content", key: "contentJson", type: "editor", editorVariant: "team", gridSpan: 12 },
        ],
      },
      {
        title: "Media Assets",
        fields: [
          { label: "Hero Image", key: "heroImage", type: "media", gridSpan: 6 },
          { label: "OG Image", key: "ogImage", type: "media", gridSpan: 6 },
        ],
      },
    ],
    sidebarSections: [
      {
        title: "Audit Trail",
        fields: [
          { label: "Published At", key: "publishedAt", type: "datetime" },
          { label: "Archived At", key: "archivedAt", type: "datetime" },
          { label: "Created At", key: "createdAt", type: "datetime" },
          { label: "Updated At", key: "updatedAt", type: "datetime" },
          {
            label: "Created By",
            key: "createdBy",
            type: "user",
            render: (rec) =>
              rec.createdBy?.profile?.fullName ||
              rec.createdBy?.name ||
              rec.createdBy?.email ||
              "—",
          },
          {
            label: "Updated By",
            key: "updatedBy",
            type: "user",
            render: (rec) =>
              rec.updatedBy?.profile?.fullName ||
              rec.updatedBy?.name ||
              rec.updatedBy?.email ||
              "—",
          },
        ],
      },
    ],
    relatedSections: [
      {
        title: "Members",
        hrefPrefix: "team-members",
        variant: "list",
        getRecords: (rec) =>
          rec.members?.map((m: any) => ({
            id: m.id,
            title: `${getMemberName(m)} (${m.role})`,
          })) || [],
      },
    ],
  };

  return <DetailEngine data={team} config={config as any} />;
}
