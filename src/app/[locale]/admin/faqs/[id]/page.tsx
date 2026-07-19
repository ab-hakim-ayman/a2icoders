import { HelpCircle } from "lucide-react";
import { RecordMetadataCard } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { faqService } from "@/features/faq/server";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewFaqPage({ params }: PageProps) {
  const { locale, id } = await params;

  let faq;
  try {
    faq = await faqService.getById(id);
  } catch {
    notFound();
  }

  if (!faq) {
    return (
      <div>
        <I18n>FAQ record not found</I18n>
      </div>
    );
  }

  const meta = [
    ["Order", String(faq.order)],
    ["Featured", faq.isFeatured ? "Yes" : "No"],
    ["Created", new Date(faq.createdAt).toLocaleString()],
    ["Updated", new Date(faq.updatedAt).toLocaleString()],
    [
      "Created by",
      faq.createdBy?.profile?.fullName || faq.createdBy?.name || faq.createdBy?.email || "N/A",
    ],
    [
      "Updated by",
      faq.updatedBy?.profile?.fullName || faq.updatedBy?.name || faq.updatedBy?.email || "N/A",
    ],
    ["Published At", faq.publishedAt ? new Date(faq.publishedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={HelpCircle}
        eyebrow={<I18n>FAQ Details</I18n>}
        title={<>{faq.question}</>}

        actions={
          <>
            <Link href={`/admin/faqs/${faq.id}/edit`}>
              <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
                <HelpCircle className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/faqs">
              <Button
                variant="outline"
                className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
              >
                <I18n>Back</I18n>
              </Button>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={faq.status as any} />
            {faq.isFeatured && (
              <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium">
                <I18n>Featured</I18n>
              </span>
            )}
            {faq.categories?.map((cat: any) => (
              <span
                key={cat.id}
                className="text-muted-foreground bg-muted/50 border-border/30 rounded-full border px-2.5 py-0.5 text-xs font-medium"
              >
                {cat.title}
              </span>
            ))}
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />
        </div>

        <div className="space-y-6">
          <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-sm backdrop-blur-xs">
            <h2 className="text-foreground border-border/50 mb-4 border-b pb-3 text-sm font-bold tracking-wider uppercase">
              <I18n>Question</I18n>
            </h2>
            <p className="text-foreground mb-6 text-base font-semibold">{faq.question}</p>
            <h2 className="text-foreground border-border/50 mb-4 border-b pb-3 text-sm font-bold tracking-wider uppercase">
              <I18n>Answer</I18n>
            </h2>
            <div className="prose dark:prose-invert text-foreground/90 max-w-none text-sm leading-relaxed">
              <p className="text-muted-foreground whitespace-pre-wrap">{faq.answer}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
