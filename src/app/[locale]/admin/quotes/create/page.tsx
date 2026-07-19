"use client";

import { useProfiles } from "@/features/profile";
import { useCreateQuote } from "@/features/quote";
import { QuoteForm } from "@/features/quote";
import type { QuotePayload } from "@/features/quote";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link, useRouter } from "@/shared/i18n";
import { ArrowLeft, Plus } from "lucide-react";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateQuotePage() {
  const router = useRouter();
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
      router.push("/admin/quotes");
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
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Plus}
        eyebrow={<I18n>Create Record</I18n>}
        title={<I18n>Create Quote</I18n>}
        description={
          <I18n>Pick a company profile, then write the statement in the company voice.</I18n>
        }
        actions={
          <Link
            href="/admin/quotes"
            className="border-border/80 bg-surface-elevated text-foreground ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 text-sm font-medium shadow-sm"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            <I18n>Back</I18n>
          </Link>
        }
      />

      {submitError && (
        <div className="border-destructive/20 bg-destructive/10 text-destructive rounded-none sm:rounded-xl border p-4 text-sm">
          {submitError}
        </div>
      )}

      <div className="ui-admin-section ui-card-hover">
        <QuoteForm
          profiles={profiles}
          onSubmit={handleSubmit}
          isSubmitting={createQuote.isPending}
        />
      </div>
    </div>
  );
}
