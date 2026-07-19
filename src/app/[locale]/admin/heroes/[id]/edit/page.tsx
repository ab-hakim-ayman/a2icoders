"use client";

import { Button } from "@/components/ui/button";
import { useHero, useUpdateHero } from "@/features/hero";
import { HeroForm } from "@/features/hero";
import { StateScreen } from "@/shared/components/StateScreen";
import { ArrowLeft, PencilLine, Sparkles } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditHeroPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();

  const { data, isLoading } = useHero(id);
  const updateHero = useUpdateHero();

  const handleSubmit = async (formData: any) => {
    await updateHero.mutateAsync({ id, data: formData });
    router.push(`/${locale}/admin/heroes`);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading hero editor..." compact />;
  }

  if (!data?.data) {
    return <StateScreen state="notFound" title="Hero record not found" compact />;
  }

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit Hero Section</I18n>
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
          <I18n>Editing stays aligned with the full admin theme system and shell spacing.</I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <HeroForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updateHero.isPending}
        />
      </div>
    </div>
  );
}
