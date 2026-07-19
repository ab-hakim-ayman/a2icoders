import I18n from "@/shared/components/I18n";
import { UserRecord } from "../types/user.types";

interface UserDetailProps {
  user: UserRecord;
}

export function UserDetail({ user }: UserDetailProps) {
  return (
    <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-6 md:p-8 xl:p-10 3xl:p-12 5xl:p-14 shadow-sm backdrop-blur-xs">
      <dl className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-8 gap-4 md:gap-6 xl:gap-8 3xl:gap-10 5xl:gap-12">
        {[
          ["Email", user.email],
          ["Name", user.name || "N/A"],
          ["Phone", user.phone || "N/A"],
          ["Role", user.role],
          ["Status", user.status],
          ["Verified", user.isVerified ? "Yes" : "No"],
          ["Last login", user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : "N/A"],
        ].map(([label, value]) => (
          <div key={label} className="border-border bg-muted/50 rounded-none sm:rounded-md border p-4 md:p-5 xl:p-6 shadow-xs">
            <dt className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              {label}
            </dt>
            <dd className="text-foreground mt-2 md:mt-3 text-sm font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      {user.profile && (
        <div className="border-border bg-muted/30 mt-6 md:mt-8 xl:mt-10 rounded-none sm:rounded-md border p-5 md:p-6 xl:p-8">
          <h3 className="text-muted-foreground text-sm font-semibold tracking-[0.18em] uppercase">
            <I18n>Profile</I18n>
          </h3>
          <p className="text-foreground mt-3 text-sm">
            {user.profile.fullName || user.profile.headline || "No profile summary available."}
          </p>
        </div>
      )}
    </div>
  );
}
