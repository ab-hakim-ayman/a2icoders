"use client";

import { Button } from "@/components/ui/button";
import { useDeleteHero, useHeroes } from "@/features/hero";
import { heroTableColumns } from "@/features/hero";
import { useHeroStore } from "@/features/hero";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { Plus, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminHeroesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useHeroStore((state) => state.page);
  const setPage = useHeroStore((state) => state.setPage);

  const { data, isLoading, error } = useHeroes({ page, limit: 10 });

  const deleteHero = useDeleteHero();

  const handleDelete = (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this hero.")) {
      deleteHero.mutateAsync(item.id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading heroes" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load heroes" compact />;
  }

  const heroes = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Sparkles}
        title={<I18n>Heroes</I18n>}
        description={<I18n>Manage hero sections and landing blocks.</I18n>}
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/heroes/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={heroTableColumns}
        data={heroes}
        searchKey="title"
        searchPlaceholder="Search by title..."
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/heroes/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/heroes/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
