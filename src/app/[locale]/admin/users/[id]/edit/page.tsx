"use client";

import { Button } from "@/components/ui/button";
import { useUpdateUser, useUser } from "@/features/user";
import { UserForm } from "@/features/user";
import { StateScreen } from "@/shared/components/StateScreen";
import { ArrowLeft, PencilLine } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditUserPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();

  const { data, isLoading, error } = useUser(id);
  const updateUser = useUpdateUser();

  const handleSubmit = async (formData: any) => {
    await updateUser.mutateAsync({ id, data: formData });
    router.push(`/${locale}/admin/users/${id}`);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading user editor" compact />;
  }

  if (error || !data?.data) {
    return <StateScreen state={error ? "error" : "notFound"} title="User not found" compact />;
  }

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit</I18n> {data.data.name || data.data.email}
          </>
        }
        description={
          <>
            <I18n>Update access, status, and profile fields from one structured editor.</I18n>
          </>
        }
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/users/${id}`)}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <PencilLine className="text-primary/80 h-4 w-4 shrink-0" />
        <span>
          <I18n>
            Email and temporary password are managed through invite and reset flows, while this
            editor focuses on account and profile details.
          </I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <UserForm
          initialData={data.data}
          mode="edit"
          onSubmit={handleSubmit}
          isSubmitting={updateUser.isPending}
        />
      </div>
    </div>
  );
}
