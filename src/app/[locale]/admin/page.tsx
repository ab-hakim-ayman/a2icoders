import { AdminStatsOverview } from "@/shared/components/site-status/AdminStatsOverview";
import { locales } from "@/shared/i18n";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface AdminDashboardProps {
  params: Promise<{ locale: string }>;
}

export default async function AdminDashboard({ params }: AdminDashboardProps) {
  const { locale } = await params;

  if (!locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <div className="ui-admin-page">
      <div className="ui-admin-container">
        {}
        <AdminPageHeader
          eyebrow={<I18n>Eyebrow</I18n>}
          title={<I18n>Title</I18n>}
          description={<I18n>Description</I18n>}
          actions={
            <div className="border-border/70 bg-surface-elevated text-muted-foreground inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium">
              <span className="bg-success h-2 w-2 animate-pulse rounded-full" /> {}
              <I18n>Workspace Ready</I18n>
            </div>
          }
        />

        {}
        <div className="space-y-5 pt-5">
          <AdminStatsOverview locale={locale} />
        </div>
      </div>
    </div>
  );
}
