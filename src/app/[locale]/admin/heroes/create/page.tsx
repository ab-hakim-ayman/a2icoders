"use client";

import { Button } from "@/components/ui/button";
import { useCreateHero } from "@/features/hero";
import { HeroForm } from "@/features/hero";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateHeroPage() {
  const router = useRouter();
  const locale = useLocale();
  const createHero = useCreateHero();

  const handleSubmit = async (data: any) => {
    await createHero.mutateAsync(data);
    router.push(`/${locale}/admin/heroes`);
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Sparkles}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create Hero Section</I18n>
          </>
        }

        actions={
          <>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/heroes`)}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <Sparkles className="text-primary/80 h-4 w-4 shrink-0" />
        <span>
          <I18n>Hero editing now matches the rest of the admin workspace in both themes.</I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <HeroForm onSubmit={handleSubmit} isSubmitting={createHero.isPending} />
      </div>
    </div>
  );
}
