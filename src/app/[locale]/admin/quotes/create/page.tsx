"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { ArrowLeft, Plus } from "lucide-react";
import { useState } from "react";

import { useProfiles } from "@/features/profile";
import { useCreateQuote, QuoteForm } from "@/features/quote";
import type { QuotePayload } from "@/features/quote";
import { Button } from "@/components/ui/button";
import { StateScreen } from "@/shared/components/StateScreen";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import I18n from "@/shared/components/I18n";

export default function CreateQuotePage() {
  const router = useRouter();
  const locale = useLocale();
  const createQuote = useCreateQuote();
  const profilesQuery = useProfiles({
    page: 1,
    limit: 200,
    sort: "fullName_asc",
  });
  const [submitError, setSubmitError] = useState<string | null>(null);

  const profiles = profilesQuery.data?.data?.data ?? [];

  const handleSubmit = async (data: QuotePayload) => {
    setSubmitError(null);
    try {
      await createQuote.mutateAsync(data);
      router.push(`/${locale}/admin/quotes`);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Failed to create quote");
    }
  };

  if (profilesQuery.isLoading) {
    return <StateScreen state="loading" title="Loading company profiles" compact />;
  }

  if (profilesQuery.error) {
    return <StateScreen state="notFound" title="Unable to load company profiles." compact />;
  }

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Plus}
        eyebrow={<I18n>Create Record</I18n>}
        title={<I18n>Create Quote</I18n>}
        description={
          <I18n>Pick a company profile, then write the statement in the company voice.</I18n>
        }
        actions={
          <Link href={`/${locale}/admin/quotes`}>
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
      {submitError && (
        <div className="border-destructive/20 bg-destructive/10 text-destructive rounded-none border p-4 text-sm sm:rounded-xl">
          {submitError}
        </div>
      )}
      <QuoteForm profiles={profiles} onSubmit={handleSubmit} isSubmitting={createQuote.isPending} />
    </div>
  );
}
