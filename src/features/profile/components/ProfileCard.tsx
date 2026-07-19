import type { ProfileRecord } from "../types/profile.types";
import I18n from "@/shared/components/I18n";

interface ProfileCardProps {
  profile: ProfileRecord;
}
export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <article className="border-border bg-card ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-xs">
      {" "}
      <div className="flex items-center justify-between gap-4">
        {" "}
        <div>
          {" "}
          <h3 className="text-foreground text-xl font-semibold">
            {profile.fullName || "Untitled profile"}
          </h3>{" "}
          <p className="text-muted-foreground text-sm">
            {profile.designation || profile.headline || "No designation"}
          </p>{" "}
        </div>{" "}
        {profile.experienceYears != null ? (
          <span className="bg-muted/50 text-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium">
            {profile.experienceYears} <I18n>yrs</I18n>
          </span>
        ) : null}{" "}
      </div>{" "}
      {profile.bio && (
        <p className="text-foreground mt-4 line-clamp-4 text-sm leading-7">{profile.bio}</p>
      )}{" "}
    </article>
  );
}
