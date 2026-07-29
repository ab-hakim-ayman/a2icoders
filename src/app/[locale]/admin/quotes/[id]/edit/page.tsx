"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { ArrowLeft, PencilLine } from "lucide-react";
import { useState } from "react";

import { useProfiles } from "@/features/profile";
import { useQuote, useUpdateQuote, QuoteForm } from "@/features/quote";
import type { QuotePayload } from "@/features/quote";
import { Button } from "@/components/ui/button";
import { StateScreen } from "@/shared/components/StateScreen";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import I18n from "@/shared/components/I18n";

export default function EditQuotePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();
  const { data, isLoading, error } = useQuote(id);
  const updateQuote = useUpdateQuote();
  const profilesQuery = useProfiles({
    page: 1,
    limit: 200,
    sort: "fullName_asc",
  });
  const [submitError, setSubmitError] = useState<string | null>(null);

  const profiles = profilesQuery.data?.data?.data ?? [];

  const handleSubmit = async (formData: QuotePayload) => {
    setSubmitError(null);
    try {
      await updateQuote.mutateAsync({ id, data: formData });
      router.push(`/${locale}/admin/quotes/${id}`);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Failed to update quote");
    }
  };

  if (isLoading || profilesQuery.isLoading) {
    return <StateScreen state="loading" title="Loading quote editor" compact />;
  }

  if (error || !data?.data) {
    return <StateScreen state={error ? "error" : "notFound"} title="Quote not found" compact />;
  }

  if (profilesQuery.error) {
    return <StateScreen state="notFound" title="Unable to load company profiles." compact />;
  }

  const quote = data.data;

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit</I18n> {quote.title || quote.authorName}
          </>
        }
        description={
          <I18n>Update the quote content, author profile, and visibility settings.</I18n>
        }
        actions={
          <Link href={`/${locale}/admin/quotes/${id}`}>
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
      <QuoteForm
        profiles={profiles}
        initialData={{
          ...quote,
          authorProfileId: quote.authorProfileId ?? undefined,
        }}
        onSubmit={handleSubmit}
        isSubmitting={updateQuote.isPending}
      />
    </div>
  );
}
