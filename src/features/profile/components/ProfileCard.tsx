import { type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { cardVariants } from "@/shared/components/card-variants";
import type { ProfileRecord } from "../types/profile.types";
import I18n from "@/shared/components/I18n";

interface ProfileCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  profile: ProfileRecord;
  hide?: boolean;
}
export function ProfileCard({
  profile,
  hide,
  variant,
  size,
  className,
  ...props
}: ProfileCardProps) {
  if (hide) return null;

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-foreground line-clamp-2 min-h-[3rem] text-base font-bold">
            {profile.fullName || "Untitled profile"}
          </h3>
          <p className="text-muted-foreground text-sm">
            {profile.designation || profile.headline || "No designation"}
          </p>
        </div>
        {profile.experienceYears != null ? (
          <span className="bg-muted/50 text-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium">
            {profile.experienceYears} <I18n>yrs</I18n>
          </span>
        ) : null}
      </div>
      <div className="flex-1">
        {profile.bio && (
          <p className="text-foreground mt-4 line-clamp-4 text-sm leading-7">{profile.bio}</p>
        )}
      </div>
    </article>
  );
}
