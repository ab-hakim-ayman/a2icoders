"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTestimonial } from "@/features/testimonial";
import { StateScreen } from "@/shared/components/StateScreen";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Link } from "@/shared/i18n";
import { Quote, Star } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

export default function ViewTestimonialPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useTestimonial(id);

  if (isLoading) return <StateScreen state="loading" title="Loading Testimonial" compact />;

  if (error || !data?.data)
    return (
      <StateScreen state={error ? "error" : "notFound"} title="Testimonial Not Found" compact />
    );

  const t = data.data;
  const stars = Array.from({ length: 5 }, (_, index) => index < t.rating);
  const meta = [
    ["Position", t.authorPosition || "Not Available"],
    ["Order", String(t.order)],
    ["Status", t.status],
    ["Featured", t.isFeatured ? "Yes" : "No"],
    ["Type", t.type],
    ["Source", t.source],
    ["Email", t.email || "Not Available"],
    ["Client", t.client?.title || "N/A"],
    ["Employee", t.employee?.name || "N/A"],
    ["Submitted At", t.submittedAt ? new Date(t.submittedAt).toLocaleString() : "Not Available"],
    ["Consent At", t.consentAt ? new Date(t.consentAt).toLocaleString() : "Not Available"],
    ["Created", new Date(t.createdAt).toLocaleString()],
    ["Updated", new Date(t.updatedAt).toLocaleString()],
    ["Published At", t.publishedAt ? new Date(t.publishedAt).toLocaleString() : "Not Available"],
    ["Archived At", t.archivedAt ? new Date(t.archivedAt).toLocaleString() : "Not Available"],
  ];

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Quote}
        eyebrow={<I18n>Testimonial Details</I18n>}
        title={t.authorName}
        badges={
          <>
            <StatusBadge status={t.status as any} />
            {t.isFeatured && (
              <span className="border-primary/20 bg-primary/10 text-primary inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </span>
            )}
          </>
        }
        actions={
          <>
            <Link href={`/admin/testimonials/${t.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <>
                  <I18n>Edit</I18n>
                </>
              </Button>
            </Link>
            <Link href="/admin/testimonials">
              <Button
                variant="outline"
                className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-5 shadow-sm"
              >
                <>
                  <I18n>Back</I18n>
                </>
              </Button>
            </Link>
          </>
        }
      />

      <div className="3xl:grid-cols-5 5xl:grid-cols-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm">
            <CardContent className="space-y-4 p-6">
              <h2 className="text-foreground border-border border-b pb-2 text-lg font-bold">
                <>
                  <I18n>Overview</I18n>
                </>
              </h2>
              <dl className="grid gap-4 sm:grid-cols-2">
                {meta.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                      {label}
                    </dt>
                    <dd className="text-foreground mt-1 text-sm font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm">
            <CardContent className="space-y-4 p-6">
              <h2 className="text-foreground border-border border-b pb-2 text-lg font-bold">
                <>
                  <I18n>Message</I18n>
                </>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{t.message}</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm">
            <CardContent className="space-y-4 p-6">
              <h2 className="text-foreground border-border border-b pb-2 text-lg font-bold">
                <>
                  <I18n>Rating</I18n>
                </>
              </h2>
              <div className="flex items-center gap-2">
                {stars.map((filled, index) => (
                  <Star
                    key={index}
                    className={`h-5 w-5 ${filled ? "fill-warning text-warning" : "text-muted-foreground/30"}`}
                  />
                ))}
                <span className="text-muted-foreground ml-2 text-sm font-medium">{t.rating}/5</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm">
            <CardContent className="space-y-4 p-6">
              <h2 className="text-foreground border-border border-b pb-2 text-lg font-bold">
                <>
                  <I18n>Profile Image</I18n>
                </>
              </h2>
              {t.authorImage ? (
                <Image
                  src={t.authorImage}
                  alt={t.authorName}
                  width={96}
                  height={96}
                  unoptimized
                  className="ring-border/30 mt-2 h-24 w-24 rounded-full object-cover ring-4"
                />
              ) : (
                <p className="text-muted-foreground text-sm">
                  <>
                    <I18n>No Profile Image</I18n>
                  </>
                </p>
              )}
            </CardContent>
          </Card>

          <RelatedRecordsSection
            title="Case Studies"
            records={t.caseStudies?.map((cs: any) => ({ id: cs.id, title: cs.title }))}
            hrefPrefix="case-studies"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Services"
            records={t.services?.map((s: any) => ({ id: s.id, title: s.title }))}
            hrefPrefix="services"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Client"
            records={t.client ? [{ id: t.client.id, title: t.client.title }] : []}
            hrefPrefix="clients"
            variant="list"
          />
          <RelatedRecordsSection
            title="Employee"
            records={
              t.employee
                ? [
                  {
                    id: t.employee.id,
                    title: (t.employee as any)?.profile?.fullName || t.employee.name,
                  },
                ]
                : []
            }
            hrefPrefix="team-members"
            variant="list"
          />
        </div>
      </div>
    </div>
  );
}
