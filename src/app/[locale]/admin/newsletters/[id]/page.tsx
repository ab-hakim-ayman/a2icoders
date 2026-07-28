"use client";

import { useNewsletter, useDeleteNewsletter } from "@/features/newsletter";
import { StateScreen } from "@/shared/components";
import { DetailEngine } from "@/shared/components/details/DetailEngine";
import { DetailEngineConfig } from "@/shared/components/details/detail-engine.types";
import { useRouter } from "next/navigation";
import { Mail } from "lucide-react";
import { useParams } from "next/navigation";

export default function ViewNewsletterPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, isPending, error } = useNewsletter(id);
  const deleteNewsletter = useDeleteNewsletter();

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading subscriber details" compact />;
  if (error || !data?.data)
    return (
      <StateScreen state={error ? "error" : "notFound"} title="Subscriber not found" compact />
    );

  const sub = data.data;

  const handleDelete = async () => {
    if (confirm("Delete this subscriber permanently?")) {
      await deleteNewsletter.mutateAsync(id);
      router.push("/admin/newsletters");
    }
  };

  const config: DetailEngineConfig<typeof sub> = {
    titleKey: "email",
    statusKey: "status",
    headerIcon: Mail,
    eyebrow: "Subscriber Details",
    actions: {
      backHref: "/admin/newsletters",
      onDelete: handleDelete,
      isDeleting: deleteNewsletter.isPending,
    },
    mainSections: [
      {
        title: "Overview",
        fields: [
          { label: "Email Address", key: "email", type: "text", gridSpan: 12 },
          { label: "Subscribed At", key: "subscribedAt", type: "datetime", gridSpan: 6 },
          { label: "Unsubscribed At", key: "unsubscribedAt", type: "datetime", gridSpan: 6 },
        ],
      },
      {
        title: "Security & Tokens",
        fields: [
          { label: "Unsubscribe Token", key: "unsubscribeToken", type: "text", gridSpan: 12 },
          {
            label: "Token Expires At",
            key: "unsubscribeTokenExpiresAt",
            type: "datetime",
            gridSpan: 12,
          },
        ],
      },
    ],
    sidebarSections: [
      {
        title: "Activity & Status",
        fields: [
          { label: "Created At", key: "createdAt", type: "datetime", gridSpan: 12 },
          { label: "Updated At", key: "updatedAt", type: "datetime", gridSpan: 12 },
          { label: "Archived At", key: "archivedAt", type: "datetime", gridSpan: 12 },
        ],
      },
    ],
  };

  return <DetailEngine data={sub} config={config as any} />;
}
