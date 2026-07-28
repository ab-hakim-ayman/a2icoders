"use client";

import { useProfile } from "@/features/profile";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Link } from "@/shared/i18n";
import { ArrowLeft, PencilLine, UserCog, Users, Globe } from "lucide-react";
import { useParams } from "next/navigation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function AdminProfileDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useProfile(id);

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading profile details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load profile" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Profile not found" compact />;

  const profile = data.data;

  const overview = [
    { label: "ID", value: profile.id },
    { label: "User ID", value: profile.userId },
    { label: "Full Name", value: profile.fullName || "N/A" },
    { label: "Headline", value: profile.headline || "N/A" },
    { label: "Designation", value: profile.designation || "N/A" },
    {
      label: "Experience",
      value: profile.experienceYears != null ? `${profile.experienceYears} years` : "N/A",
    },
    { label: "Is Public", value: profile.isPublic ? "Yes" : "No" },
    { label: "Avatar", value: profile.avatar || "N/A" },
    { label: "Cover Image", value: profile.coverImage || "N/A" },
  ];

  const socialLinks = [
    { label: "GitHub", value: profile.githubUrl || "N/A" },
    { label: "LinkedIn", value: profile.linkedinUrl || "N/A" },
    { label: "Portfolio", value: profile.portfolioUrl || "N/A" },
  ];

  const activity = [
    { label: "Created At", value: formatDate(profile.createdAt) },
    { label: "Updated At", value: formatDate(profile.updatedAt) },
  ];

  const hasSocialLinks = profile.githubUrl || profile.linkedinUrl || profile.portfolioUrl;

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={UserCog}
        eyebrow={<I18n>Profile Details</I18n>}
        title={profile.fullName || profile.designation || "Untitled Profile"}
        description={<I18n>Inspect the profile record that powers team pages and user bios.</I18n>}
        actions={
          <>
            <Link href={"/admin/profiles/" + id + "/edit"}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <PencilLine className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/profiles">
              <Button
                variant="outline"
                className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-4 shadow-sm"
              >
                <Users className="mr-2 h-4 w-4" />
                <I18n>Profiles</I18n>
              </Button>
            </Link>
            <Link href="/admin">
              <Button
                variant="outline"
                className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-4 shadow-sm"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Dashboard</I18n>
              </Button>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={profile.isPublic ? "PUBLISHED" : "DRAFT"} />
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          {profile.bio && (
            <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="p-6">
                <h3 className="text-foreground mb-3 flex items-center gap-2 text-base font-bold">
                  <UserCog className="text-primary/70 h-4 w-4" />
                  <I18n>Biography</I18n>
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                  {profile.bio}
                </p>
              </CardContent>
            </Card>
          )}

          {hasSocialLinks && (
            <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="p-6">
                <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                  <Globe className="text-primary/70 h-4 w-4" />
                  <I18n>Social Links</I18n>
                </h3>
                <RecordMetadataCard title="" items={socialLinks} />
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <RecordMetadataCard title="Activity" items={activity} />
        </div>
      </div>
    </div>
  );
}
