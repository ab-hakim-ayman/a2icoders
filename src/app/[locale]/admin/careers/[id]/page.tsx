"use client";

import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { BriefcaseBusiness } from "lucide-react";
import { useCareer, useDeleteCareer, useJobApplications } from "@/features/career";
import { StateScreen } from "@/shared/components";
import { DetailEngine } from "@/shared/components/details/DetailEngine";
import { DetailEngineConfig } from "@/shared/components/details/detail-engine.types";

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
  const applications = (applicationsResult as any)?.data || [];

  const handleDelete = async () => {
    if (!confirm("Delete this career posting permanently?")) return;
    await deleteCareer.mutateAsync(id);
    router.push("/admin/careers");
  };

  const config: DetailEngineConfig<typeof career> = {
    titleKey: "title",
    subtitleKey: "shortDesc",
    statusKey: "status",
    isFeaturedKey: "isOpen",
    headerIcon: BriefcaseBusiness,
    eyebrow: "Career Details",
    actions: {
      editHref: `/admin/careers/${career.id}/edit`,
      backHref: "/admin/careers",
      onDelete: handleDelete,
      isDeleting: deleteCareer.isPending,
    },
    mainSections: [
      {
        title: "Overview",
        fields: [
          { label: "Slug", key: "slug", type: "text", gridSpan: 6 },
          { label: "Location", key: "location", type: "text", gridSpan: 6 },
          {
            label: "Type",
            key: "type",
            type: "text",
            gridSpan: 6,
            render: (rec) => rec.type.replace(/_/g, " "),
          },
          { label: "Salary Range", key: "salaryRange", type: "text", gridSpan: 6 },
          {
            label: "Application Deadline",
            key: "applicationDeadline",
            type: "datetime",
            gridSpan: 6,
          },
          { label: "Order", key: "order", type: "text", gridSpan: 6 },
        ],
      },
      {
        title: "Job Description",
        fields: [
          {
            label: "Content",
            key: "contentJson",
            type: "editor",
            editorVariant: "career",
            gridSpan: 12,
          },
        ],
      },
    ],
    sidebarSections: [
      {
        title: "Audit Trail",
        fields: [
          { label: "Published At", key: "publishedAt", type: "datetime" },
          { label: "Archived At", key: "archivedAt", type: "datetime" },
          { label: "Created At", key: "createdAt", type: "datetime" },
          { label: "Updated At", key: "updatedAt", type: "datetime" },
          {
            label: "Created By",
            key: "createdBy",
            type: "user",
            render: (rec) =>
              rec.createdBy?.profile?.fullName ||
              rec.createdBy?.name ||
              rec.createdBy?.email ||
              "—",
          },
          {
            label: "Updated By",
            key: "updatedBy",
            type: "user",
            render: (rec) =>
              rec.updatedBy?.profile?.fullName ||
              rec.updatedBy?.name ||
              rec.updatedBy?.email ||
              "—",
          },
        ],
      },
    ],
    relatedSections: [
      {
        title: "Job Applications",
        hrefPrefix: "job-applications",
        variant: "list",
        getRecords: (rec) =>
          applications.map((app: any) => ({
            id: app.id,
            title: `${app.name} (${app.email}) — Status: ${app.status}`,
          })),
      },
    ],
  };

  return <DetailEngine data={career} config={config as any} />;
}
