"use client";

import { Button } from "@/components/ui/button";
import { useCreateTechnology } from "@/features/technology";
import { TechnologyForm } from "@/features/technology";
import { ArrowLeft, Cpu, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateTechnologyPage() {
  const router = useRouter();
  const locale = useLocale();
  const createTechnology = useCreateTechnology();

  const handleSubmit = async (data: any) => {
    await createTechnology.mutateAsync(data);
    router.push(`/${locale}/admin/technologies`);
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Plus}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create Technology</I18n>
          </>
        }

        actions={
          <>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/technologies`)}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <Cpu className="text-primary/80 h-4 w-4 shrink-0" />
        <span>
          <I18n>Technology creation now shares the same refined shell as the rest of admin.</I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <TechnologyForm onSubmit={handleSubmit} isSubmitting={createTechnology.isPending} />
      </div>
    </div>
  );
}
