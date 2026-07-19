"use client";

import { useAbout } from "@/features/about";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { ContentRenderer } from "@/components/content/ContentRenderer";
import { Link } from "@/shared/i18n";
import { FileText } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function ViewAboutPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useAbout(id);

  if (isLoading) return <StateScreen state="loading" title="Loading about section" compact />;

  if (error || !data?.data)
    return (
      <StateScreen state={error ? "error" : "notFound"} title="About section not found" compact />
    );

  const about = data.data;
  const meta = [
    ["Published", about.status === "PUBLISHED" ? "Yes" : "No"],
    ["Archived", about.status === "ARCHIVED" ? "Yes" : "No"],
    ["Created", new Date(about.createdAt).toLocaleString()],
    ["Updated", new Date(about.updatedAt).toLocaleString()],
    [
      "Created by",
      about.createdBy?.profile?.fullName ||
        about.createdBy?.name ||
        about.createdBy?.email ||
        "N/A",
    ],
    [
      "Updated by",
      about.updatedBy?.profile?.fullName ||
        about.updatedBy?.name ||
        about.updatedBy?.email ||
        "N/A",
    ],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={FileText}
        eyebrow={<I18n>About Details</I18n>}
        title={<>{about.title}</>}
        description={about.shortDesc}
        actions={
          <>
            <Link
              href={"/admin/abouts/" + about.id + "/edit"}
              className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-5 font-semibold shadow-sm"
            >
              <I18n>Edit</I18n>
            </Link>
            <Link
              href="/admin/abouts"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 shadow-sm"
            >
              <I18n>Back</I18n>
            </Link>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value }))}
          />
          {about.heroImage && (
            <div className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
              <div className="relative aspect-4/3 w-full">
                <Image
                  src={about.heroImage}
                  alt={about.title}
                  fill
                  sizes="(min-width: 1024px) 28vw, 100vw"
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {/* 🛠️ FIXED: আপনার প্রোভাইড করা ক্লিন টার্নারি এবং ContentRenderer স্ট্রাকচার এখানে অ্যাপ্লাই করা হলো */}
          {about.contentJson ? (
            <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-sm backdrop-blur-xs">
              <h2 className="text-foreground border-border/50 mb-4 border-b pb-3 text-sm font-bold tracking-wider uppercase">
                <I18n>Main Content</I18n>
              </h2>
              <div className="mt-5">
                <ContentRenderer
                  variant="about"
                  content={about.contentJson as any}
                  legacyContent={typeof about.contentJson === "string" ? about.contentJson : null}
                />
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground italic">
              <I18n>No long-form content JSON payload available.</I18n>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
