"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { ArrowLeft, BriefcaseBusiness } from "lucide-react";

import { useCreateCareer, CareerForm } from "@/features/career";
import { Button } from "@/components/ui/button";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import I18n from "@/shared/components/I18n";

export default function CreateCareerPage() {
  const router = useRouter();
  const locale = useLocale();
  const createCareer = useCreateCareer();

  const handleSubmit = async (data: any) => {
    await createCareer.mutateAsync(data);
    router.push(`/${locale}/admin/careers`);
  };

  return (
    <div className="ui-reveal-up space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={BriefcaseBusiness}
        eyebrow={<I18n>Create Record</I18n>}
        title={<I18n>Create Career</I18n>}
        description={
          <I18n>Add a new job opening with details, location, and application settings.</I18n>
        }
        actions={
          <Link href={`/${locale}/admin/careers`}>
            <Button
              variant="outline"
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </Link>
        }
      />
      <CareerForm onSubmit={handleSubmit} isSubmitting={createCareer.isPending} />
    </div>
  );
}
