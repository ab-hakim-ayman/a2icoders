"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Link, useRouter } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { useCareer, useDeleteCareer, useJobApplications } from "@/features/career";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  BriefcaseBusiness,
  PencilLine,
  Trash2,
  ArrowLeft,
  MapPin,
  Clock,
  DollarSign,
  Hash,
  Calendar,
  History,
  UserCog,
  Eye,
  Users,
  FileText,
} from "lucide-react";
import { Link as LinkIcon } from "lucide-react";
import I18n from "@/shared/components/I18n";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function CareerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, isPending, error } = useCareer(id);
  const deleteCareer = useDeleteCareer();
  const { data: applicationsResult } = useJobApplications({ careerId: id, page: 1, limit: 50 });

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading career details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load career" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Career not found" compact />;

  const career = data.data;
  const r = applicationsResult as { data: any[]; meta?: { total: number } } | undefined;
  const applications: any[] = r?.data || [];
  const applicationsCount = r?.meta?.total || applications.length;

  const handleDelete = async () => {
    if (!confirm("Delete this career posting permanently?")) return;
    await deleteCareer.mutateAsync(id);
    router.push("/admin/careers");
  };

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={BriefcaseBusiness}
        eyebrow={<I18n>Career Details</I18n>}
        title={<>{career.title}</>}
        description={career.shortDesc}
        actions={
          <>
            <Link
              href={`/admin/careers/${career.id}/edit`}
              className={buttonVariants({
                variant: "default",
                className:
                  "ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-5 shadow-sm",
              })}
            >
              <PencilLine className="h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <button
              onClick={handleDelete}
              className="border-border bg-surface-elevated text-destructive hover:bg-muted hover:text-destructive/90 ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 shadow-sm"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              <I18n>Delete</I18n>
            </button>
            <Link
              href="/admin/careers"
              className={buttonVariants({
                variant: "outline",
                className:
                  "border-border bg-surface-elevated text-foreground ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-4 shadow-sm",
              })}
            >
              <ArrowLeft className="h-4 w-4" />
              <I18n>Back</I18n>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={career.status as any} />
            {career.isOpen && (
              <Badge className="border-green-500/20 bg-green-500/10 text-green-500">Open</Badge>
            )}
            <Badge variant="secondary" className="border-border bg-muted/60">
              <MapPin className="mr-1 h-3 w-3" /> {career.location}
            </Badge>
            <Badge variant="secondary" className="border-border bg-muted/60">
              <Clock className="mr-1 h-3 w-3" /> {career.type.replace(/_/g, " ")}
            </Badge>
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          {/* Overview */}
          <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
            <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
              <Hash className="text-primary/70 h-4 w-4" />
              <I18n>Overview</I18n>
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  ID
                </dt>
                <dd className="text-foreground mt-1 truncate font-mono text-xs" title={career.id}>
                  {career.id}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <Hash className="h-3 w-3" /> Slug
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {career.slug}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <MapPin className="h-3 w-3" /> Location
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {career.location}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <BriefcaseBusiness className="h-3 w-3" /> Type
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">
                  {career.type.replace(/_/g, " ")}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <DollarSign className="h-3 w-3" /> Salary Range
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {career.salaryRange || "N/A"}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <Calendar className="h-3 w-3" /> Application Deadline
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">
                  {formatDate(career.applicationDeadline)}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  Open
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">
                  {career.isOpen ? "Yes" : "No"}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  Order
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">{career.order}</dd>
              </div>
            </div>
          </div>

          {/* Job Description */}
          {!!career.contentJson && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <FileText className="text-primary/70 h-4 w-4" />
                <I18n>Job Description</I18n>
              </h3>
              <p className="text-muted-foreground text-sm italic">
                <I18n>Content managed via the rich text editor.</I18n>
              </p>
            </div>
          )}

          {/* Applications Table */}
          <div className="border-border bg-card/60 flex flex-col overflow-hidden rounded-xl border shadow-sm">
            <div className="border-border bg-surface-elevated flex items-center justify-between border-b p-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 flex h-8 w-8 items-center justify-center rounded-full">
                  <Users className="text-primary h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-foreground text-sm font-bold tracking-wider uppercase">
                    <I18n>Applications</I18n>
                  </h2>
                  <p className="text-muted-foreground mt-0.5 text-xs font-medium">
                    {applicationsCount} total
                  </p>
                </div>
              </div>
              <Link
                href={`/admin/job-applications?careerId=${career.id}`}
                className="text-primary hover:text-primary-hover text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                <I18n>View All</I18n>
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/30 text-muted-foreground border-border border-b text-xs font-bold tracking-widest uppercase">
                  <tr>
                    <th className="px-6 py-4 font-semibold">
                      <I18n>Applicant</I18n>
                    </th>
                    <th className="px-6 py-4 font-semibold">
                      <I18n>Status</I18n>
                    </th>
                    <th className="px-6 py-4 font-semibold">
                      <I18n>Applied</I18n>
                    </th>
                    <th className="px-6 py-4 text-right font-semibold">
                      <I18n>Action</I18n>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-border/50 bg-background/20 divide-y">
                  {(applications as any[]).length > 0 ? (
                    (applications as any[]).slice(0, 10).map((app: any) => (
                      <tr key={app.id} className="hover:bg-muted/30 group transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-foreground group-hover:text-primary font-semibold transition-colors">
                            {app.name}
                          </div>
                          <div className="text-muted-foreground mt-0.5 text-xs">{app.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold tracking-widest uppercase ${app.status === "PENDING"
                              ? "border-amber-500/20 bg-amber-500/10 text-amber-500"
                              : app.status === "REVIEWED"
                                ? "border-blue-500/20 bg-blue-500/10 text-blue-500"
                                : app.status === "SHORTLISTED"
                                  ? "border-indigo-500/20 bg-indigo-500/10 text-indigo-500"
                                  : app.status === "REJECTED"
                                    ? "bg-destructive/10 text-destructive border-destructive/20"
                                    : app.status === "HIRED"
                                      ? "bg-success/10 text-success border-success/20"
                                      : ""
                              }`}
                          >
                            {app.status}
                          </span>
                        </td>
                        <td className="text-muted-foreground px-6 py-4 text-xs font-medium whitespace-nowrap">
                          {new Date(app.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-right whitespace-nowrap">
                          <Link
                            href={`/admin/job-applications/${app.id}`}
                            className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex h-8 w-8 items-center justify-center rounded-full border shadow-sm transition-all"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="text-muted-foreground px-6 py-12 text-center text-sm font-medium"
                      >
                        <I18n>No applications received for this position yet.</I18n>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="w-full space-y-6">
          {/* Activity */}
          <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
            <h3 className="text-muted-foreground mb-3 flex items-center gap-2 text-sm font-semibold">
              <History className="text-primary/70 h-4 w-4" />
              <I18n>Activity</I18n>
            </h3>
            <div className="space-y-3 text-xs">
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  Published At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(career.publishedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  Archived At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(career.archivedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Clock className="mr-1 inline h-3 w-3" /> Created At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(career.createdAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Clock className="mr-1 inline h-3 w-3" /> Updated At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(career.updatedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <UserCog className="mr-1 inline h-3 w-3" /> Created By
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {career.createdBy?.profile?.fullName ||
                    career.createdBy?.name ||
                    career.createdBy?.email ||
                    "N/A"}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <UserCog className="mr-1 inline h-3 w-3" /> Updated By
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {career.updatedBy?.profile?.fullName ||
                    career.updatedBy?.name ||
                    career.updatedBy?.email ||
                    "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
