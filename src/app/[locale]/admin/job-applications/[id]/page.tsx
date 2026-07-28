"use client";

import { useParams } from "next/navigation";
import { Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import {
  useDeleteJobApplication,
  useJobApplication,
  useUpdateJobApplicationStatus,
} from "@/features/career";
import { StateScreen } from "@/shared/components";
import { useRouter } from "next/navigation";
import { DetailEngine } from "@/shared/components/details/DetailEngine";
import { DetailEngineConfig } from "@/shared/components/details/detail-engine.types";
import { enumLabel } from "@/shared/utils/enum-label";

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

  const config: DetailEngineConfig<typeof application> = {
    titleKey: "name",
    subtitleKey: "email",
    statusKey: "status",
    headerIcon: Inbox,
    eyebrow: "Candidate Review",
    actions: {
      backHref: "/admin/job-applications",
      onDelete: handleDelete,
      isDeleting: deleteApplication.isPending,
    },
    mainSections: [
      {
        title: "Overview",
        fields: [
          { label: "Email", key: "email", type: "text", gridSpan: 6 },
          {
            label: "Phone",
            key: "phone",
            type: "text",
            gridSpan: 6,
            render: (rec) => rec.phone || "—",
          },
          { label: "Resume Link", key: "resumeUrl", type: "link", gridSpan: 12 },
        ],
      },
      {
        title: "Application Status Update",
        fields: [
          {
            label: "Candidate Status",
            key: "status",
            type: "custom",
            gridSpan: 12,
            render: () => (
              <div className="max-w-[240px]">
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
                  ariaLabel="Job application status"
                />
              </div>
            ),
          },
        ],
      },
      {
        title: "Cover Letter",
        fields: [
          {
            label: "Cover Letter Content",
            key: "coverLetter",
            type: "custom",
            gridSpan: 12,
            render: () => (
              <div className="bg-background/30 border-border rounded-xl border p-4 text-sm leading-relaxed whitespace-pre-wrap">
                {application.coverLetter || (
                  <span className="text-muted-foreground italic">No cover letter provided.</span>
                )}
              </div>
            ),
          },
        ],
      },
    ],
    sidebarSections: [
      {
        title: "Activity Trail",
        fields: [
          { label: "Reviewed At", key: "reviewedAt", type: "datetime" },
          { label: "Created At", key: "createdAt", type: "datetime" },
          { label: "Updated At", key: "updatedAt", type: "datetime" },
        ],
      },
    ],
    relatedSections: [
      {
        title: "Career Position",
        hrefPrefix: "careers",
        variant: "list",
        getRecords: (rec) => (rec.career ? [{ id: rec.career.id, title: rec.career.title }] : []),
      },
    ],
  };

  return <DetailEngine data={application} config={config as any} />;
}
