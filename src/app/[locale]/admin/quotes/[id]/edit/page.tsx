"use client";

import { useProfiles } from "@/features/profile";
import { useQuote, useUpdateQuote } from "@/features/quote";
import { QuoteForm } from "@/features/quote";
import type { QuotePayload } from "@/features/quote";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link, useRouter } from "@/shared/i18n";
import { ArrowLeft, PencilLine } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditQuotePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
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
      router.push("/admin/quotes/" + id);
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
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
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
          <Link
            href={"/admin/quotes/" + id}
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
          initialData={{
            ...quote,
            authorProfileId: quote.authorProfileId ?? undefined,
          }}
          onSubmit={handleSubmit}
          isSubmitting={updateQuote.isPending}
        />
      </div>
    </div>
  );
}
