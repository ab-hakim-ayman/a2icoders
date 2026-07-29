"use client";

import { Button } from "@/components/ui/button";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { RotateCcw, UserCog } from "lucide-react";
import { useMemo } from "react";
import { useProfiles, useProfileStore, profileTableColumns } from "@/features/profile";
import { Link, useRouter } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AdminProfilesPage() {
  const router = useRouter();
  const locale = useLocale();
  const store = useProfileStore();

  const query = useMemo(
    () => ({
      page: store.page,
      limit: store.limit,
      sort: store.sort,
    }),
    [store.page, store.limit, store.sort]
  );

  const { data, isLoading, error } = useProfiles(query);
  const result = data?.data;
  const profiles = result?.data ?? [];
  const meta = result?.meta;
  const totalPages = meta?.totalPages ?? 1;
  const currentPage = meta?.page ?? store.page;

  const filters: DataTableFilterConfig[] = [
    {
      key: "isPublic",
      placeholder: "Visibility",
      options: [
        { label: "Public", value: "true" },
        { label: "Private", value: "false" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <div className="-header">
        <AdminPageBanner
          icon={UserCog}
          title={<I18n>Profiles</I18n>}
          description={
            <I18n>Manage member profiles, visibility, and public presence from one workspace.</I18n>
          }
          actions={
            <Link
              href="/admin/profiles/me"
              className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
            >
              <UserCog className="h-4 w-4" />
              <I18n>My profile</I18n>
            </Link>
          }
        />

        <div className="mt-4 flex flex-col gap-3 xl:flex-row xl:flex-wrap xl:items-end">
          <label className="min-w-0 xl:min-w-48">
            <span className="text-muted-foreground block text-sm font-medium">
              <I18n>Sort</I18n>
            </span>
            <Select
              value={store.sort}
              onValueChange={(value) => store.setSort(value as typeof store.sort)}
            >
              <SelectTrigger className="mt-2 w-full xl:min-w-48">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="createdAt_desc">Newest first</SelectItem>
                <SelectItem value="createdAt_asc">Oldest first</SelectItem>
                <SelectItem value="fullName_asc">Name A-Z</SelectItem>
                <SelectItem value="fullName_desc">Name Z-A</SelectItem>
                <SelectItem value="designation_asc">Designation A-Z</SelectItem>
                <SelectItem value="designation_desc">Designation Z-A</SelectItem>
                <SelectItem value="experienceYears_desc">Most experience</SelectItem>
                <SelectItem value="experienceYears_asc">Least experience</SelectItem>
              </SelectContent>
            </Select>
          </label>
          <label className="min-w-0 sm:w-32">
            <span className="text-muted-foreground block text-sm font-medium">
              <I18n>Per page</I18n>
            </span>
            <Select
              value={String(store.limit)}
              onValueChange={(value) => store.setLimit(Number(value))}
            >
              <SelectTrigger className="mt-2 w-32">
                <SelectValue placeholder="10" />
              </SelectTrigger>
              <SelectContent>
                {[10, 20, 50].map((v) => (
                  <SelectItem key={v} value={String(v)}>
                    {v}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>
          <button
            type="button"
            onClick={store.reset}
            className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex w-full items-center justify-center gap-2 self-start rounded-lg border px-3 py-3 text-sm font-medium shadow-sm disabled:pointer-events-none disabled:opacity-50 sm:w-auto xl:self-end"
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
            <DataTableEngine
              columns={profileTableColumns}
              data={profiles}
              searchKey="fullName"
              searchPlaceholder="Search profiles..."
              filters={filters}
              isLoading={isLoading}
              pageCount={totalPages}
              currentPage={currentPage}
              onPageChange={store.setPage}
              onView={(item) => router.push(`/${locale}/admin/profiles/${item.id}`)}
              onEdit={(item) => router.push(`/${locale}/admin/profiles/${item.id}/edit`)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
