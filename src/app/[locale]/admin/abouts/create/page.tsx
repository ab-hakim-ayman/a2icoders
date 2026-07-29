"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { ArrowLeft, FileText } from "lucide-react";

import { useCreateAbout, AboutForm } from "@/features/about";
import { Button } from "@/components/ui/button";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import I18n from "@/shared/components/I18n";

export default function CreateAboutPage() {
  const router = useRouter();
  const locale = useLocale();
  const createAbout = useCreateAbout();

  const handleSubmit = async (data: any) => {
    await createAbout.mutateAsync(data);
    router.push(`/${locale}/admin/abouts`);
  };

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={FileText}
        eyebrow={<I18n>Create Record</I18n>}
        title={<I18n>Create About Section</I18n>}
        description={<I18n>Add a polished narrative block for the public about experience.</I18n>}
        actions={
          <Link href={`/${locale}/admin/abouts`}>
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
      <AboutForm onSubmit={handleSubmit} isSubmitting={createAbout.isPending} />
    </div>
  );
}
