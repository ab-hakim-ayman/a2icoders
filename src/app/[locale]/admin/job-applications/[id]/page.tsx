"use client";

import {
  useDeleteJobApplication,
  useJobApplication,
  useUpdateJobApplicationStatus,
} from "@/features/career";
import { Select, StateScreen, RecordMetadataCard } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Link, useRouter } from "@/shared/i18n";
import { ArrowLeft, FileText, Inbox, Trash2, BriefcaseBusiness } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { enumLabel } from "@/shared/utils/enum-label";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function AdminJobApplicationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, isPending, error } = useJobApplication(id);
  const updateStatus = useUpdateJobApplicationStatus();
  const deleteApplication = useDeleteJobApplication();

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading Application Details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load application" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Application not found" compact />;

  const application = data.data;

  const handleStatusChange = async (status: string | null) => {
    if (!status) return;
    await updateStatus.mutateAsync({ id, data: { status } });
  };

  const handleDelete = async () => {
    if (
      confirm("Are you sure you want to delete this job application? This action cannot be undone.")
    ) {
      await deleteApplication.mutateAsync(id);
      router.push("/admin/job-applications");
    }
  };

  const overview = [
    { label: "ID", value: application.id },
    { label: "Career ID", value: application.careerId },
    { label: "Name", value: application.name },
    { label: "Email", value: application.email },
    { label: "Phone", value: application.phone || "N/A" },
    { label: "Status", value: enumLabel(application.status) },
    { label: "Resume URL", value: application.resumeUrl },
    { label: "Career", value: application.career?.title || "N/A" },
  ];

  const activity = [
    { label: "Reviewed At", value: formatDate(application.reviewedAt) },
    { label: "Created At", value: formatDate(application.createdAt) },
    { label: "Updated At", value: formatDate(application.updatedAt) },
  ];

  return (
    <div className=" ui-reveal-up  space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Inbox}
        eyebrow={<I18n>Candidate Review</I18n>}
        title={application.name}
        description={
          application.career?.title ? `Applied for ${application.career.title}` : undefined
        }
        actions={
          <>
            <Select
              value={application.status}
              onValueChange={handleStatusChange}
              options={[
                { value: "PENDING", label: enumLabel("PENDING") },
                { value: "REVIEWED", label: enumLabel("REVIEWED") },
                { value: "SHORTLISTED", label: enumLabel("SHORTLISTED") },
                { value: "REJECTED", label: enumLabel("REJECTED") },
                { value: "HIRED", label: enumLabel("HIRED") },
              ]}
              className="h-10 min-w-[180px] shadow-sm"
              ariaLabel="Job application status"
            />
            <Button
              variant="outline"
              onClick={handleDelete}
              disabled={deleteApplication.isPending}
              className="bg-destructive/10 border-destructive/20 text-destructive hover:bg-destructive/20 ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              <I18n>Delete</I18n>
            </Button>
            <Link
              href={
                application.careerId
                  ? `/admin/careers/${application.careerId}`
                  : "/admin/job-applications"
              }
            >
              <Button
                variant="outline"
                className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-4 shadow-sm"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Button>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={application.status} />
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="p-6">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <FileText className="text-primary/70 h-4 w-4" />
                <I18n>Cover Letter</I18n>
              </h3>
              <div className="bg-background/30 border-border rounded-xl border p-4 text-sm leading-relaxed whitespace-pre-wrap">
                {application.coverLetter ? (
                  application.coverLetter
                ) : (
                  <span className="text-muted-foreground italic">
                    <I18n>No cover letter provided.</I18n>
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <RecordMetadataCard title="Activity" items={activity} />

          <Card className="border-border bg-card/60 rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="p-6">
              <h3 className="text-foreground mb-3 flex items-center gap-2 text-base font-bold">
                <BriefcaseBusiness className="text-primary/70 h-4 w-4" />
                <I18n>Quick Contacts</I18n>
              </h3>
              <div className="space-y-2 text-xs">
                <div className="bg-muted/30 border-border rounded-lg border p-4">
                  <span className="text-muted-foreground block text-xs font-bold uppercase">
                    Email
                  </span>
                  <span className="text-foreground mt-0.5 block font-semibold">
                    {application.email}
                  </span>
                </div>
                <div className="bg-muted/30 border-border rounded-lg border p-4">
                  <span className="text-muted-foreground block text-xs font-bold uppercase">
                    Phone
                  </span>
                  <span className="text-foreground mt-0.5 block font-semibold">
                    {application.phone || "N/A"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
