"use client";

import type { AdminProfileRecord } from "@/features/profile";
import { Pagination, Select, StateScreen } from "@/shared/components";
import { Link } from "@/shared/i18n";
import { RotateCcw, Search, UserCog } from "lucide-react";
import { useMemo } from "react";

import { useProfiles, useUpdateProfileVisibility } from "@/features/profile";
import { useProfileStore } from "@/features/profile";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { createProfileColumns } from "@/features/profile";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminProfilesPage() {
  const router = useRouter();
  const locale = useLocale();
  const store = useProfileStore();
  const updateVisibility = useUpdateProfileVisibility();

  const query = useMemo(
    () => ({
      page: store.page,
      limit: store.limit,
      search: store.search || undefined,
      isPublic: store.isPublic === null ? undefined : store.isPublic,
      sort: store.sort,
    }),
    [store.page, store.limit, store.search, store.isPublic, store.sort]
  );

  const { data, isLoading, error } = useProfiles(query);
  const result = data?.data;
  const profiles = result?.data ?? [];
  const meta = result?.meta;
  const totalPages = meta?.totalPages ?? 1;
  const currentPage = meta?.page ?? store.page;

  const handleToggleVisibility = async (profile: AdminProfileRecord) => {
    await updateVisibility.mutateAsync({
      id: profile.id,
      data: { isPublic: !profile.isPublic },
    });
  };

  const columns = createProfileColumns({
    onView: (id) => router.push(`/${locale}/admin/profiles/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/profiles/${id}/edit`),
  });

  return (
    <div className="ui-admin-page ui-reveal-up space-y-6">
      <div className="ui-admin-page-header">
        <AdminPageHeader
          icon={UserCog}
          title={<I18n>Profiles</I18n>}
          description={
            <I18n>Manage member profiles, visibility, and public presence from one workspace.</I18n>
          }
          actions={
            <Link
              href="/admin/profiles/me"
              className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
            >
              <UserCog className="h-4 w-4" />
              <I18n>My profile</I18n>
            </Link>
          }
        />

        <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <label className="md:col-span-2 xl:col-span-1">
            <span className="text-muted-foreground block text-sm font-medium">
              <I18n>Search</I18n>
            </span>
            <div className="relative mt-2">
              <Search className="ui-field-icon" />
              <input
                value={store.search}
                onChange={(event) => store.setSearch(event.target.value)}
                placeholder="Search profiles..."
                className="border-border bg-input text-foreground placeholder:text-muted-foreground hover:border-border-strong focus:border-ring focus:ring-ring/10 block w-full rounded-xl border px-4 py-3 pl-11 text-sm shadow-xs transition-colors focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
          </label>
          <label>
            <span className="text-muted-foreground block text-sm font-medium">
              <I18n>Public</I18n>
            </span>
            <Select
              ariaLabel="Filter public profiles"
              value={store.isPublic === null ? "all" : String(store.isPublic)}
              onValueChange={(value) =>
                store.setIsPublic(value === "all" ? null : value === "true")
              }
              className="mt-2 w-full"
              options={[
                { value: "all", label: "All" },
                { value: "true", label: "Public" },
                { value: "false", label: "Private" },
              ]}
            />
          </label>
        </div>

        <div className="mt-4 flex flex-col gap-3 xl:flex-row xl:flex-wrap xl:items-end">
          <label className="min-w-0 xl:min-w-48">
            <span className="text-muted-foreground block text-sm font-medium">
              <I18n>Sort</I18n>
            </span>
            <Select
              ariaLabel="Sort profiles"
              value={store.sort}
              onValueChange={(value) => store.setSort(value as typeof store.sort)}
              className="mt-2 w-full xl:min-w-48"
              options={[
                { value: "createdAt_desc", label: "Newest first" },
                { value: "createdAt_asc", label: "Oldest first" },
                { value: "fullName_asc", label: "Name A-Z" },
                { value: "fullName_desc", label: "Name Z-A" },
                { value: "designation_asc", label: "Designation A-Z" },
                { value: "designation_desc", label: "Designation Z-A" },
                { value: "experienceYears_desc", label: "Most experience" },
                { value: "experienceYears_asc", label: "Least experience" },
              ]}
            />
          </label>
          <label className="min-w-0 sm:w-32">
            <span className="text-muted-foreground block text-sm font-medium">
              <I18n>Per page</I18n>
            </span>
            <Select
              ariaLabel="Profiles per page"
              value={String(store.limit)}
              onValueChange={(value) => store.setLimit(Number(value))}
              className="mt-2 w-32"
              options={[
                { value: "10", label: "10" },
                { value: "20", label: "20" },
                { value: "50", label: "50" },
              ]}
            />
          </label>
          <button
            type="button"
            onClick={store.reset}
            className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex w-full items-center justify-center gap-2 self-start rounded-lg border px-3 py-2.5 text-sm font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50 sm:w-auto xl:self-end"
          >
            <RotateCcw className="h-4 w-4" />
            <I18n>Reset filters</I18n>
          </button>
          {meta && (
            <div className="text-muted-foreground text-sm xl:ml-auto xl:self-end">
              {meta.total} <I18n>profile</I18n>
              {meta.total === 1 ? "" : "s"}
            </div>
          )}
        </div>
      </div>

      <div className="ui-admin-hero">
        {isLoading ? (
          <StateScreen state="loading" title="Loading profiles" compact />
        ) : error ? (
          <StateScreen state="error" title="Unable to load profiles" compact />
        ) : (
          <div className="space-y-6">
            <UniversalDataTable columns={columns} data={profiles} searchKey="fullName" />
            {totalPages > 1 ? (
              <div className="border-border/70 border-t pt-5">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={store.setPage}
                />
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
