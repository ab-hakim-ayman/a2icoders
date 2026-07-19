"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { useCurrentUser } from "@/features/auth";
import { Loader } from "@/shared/components";
import { PanelLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { AdminSidebar } from "@/shared/components/AdminSidebar";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const { data, isLoading } = useCurrentUser();
  const isAuthenticated = !!data?.data?.user;
  const userRole = data?.data?.user?.role;

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.push(`/${locale}/login`);
      return;
    }

    if (userRole === "EMPLOYEE" && !pathname.includes("/admin/profiles/me")) {
      router.push(`/${locale}/admin/profiles/me`);
      return;
    }

    window.scrollTo(0, 0);
  }, [isLoading, isAuthenticated, userRole, pathname, locale, router]);

  if (isLoading) {
    return (
      <Loader
        mode="fullscreen"
        size="lg"
        message="Loading admin workspace..."
        className="bg-background min-h-screen"
      />
    );
  }

  if (!isAuthenticated) return null;

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="bg-background relative flex h-screen w-full overflow-hidden">
        <AdminSidebar userRole={userRole} />

        <div className="bg-background relative flex flex-1 flex-col overflow-hidden">
          <header className="border-border/50 bg-card/40 z-20 flex h-14 shrink-0 items-center gap-4 border-b px-4 backdrop-blur-md md:px-6">
            <SidebarTrigger className="border-border/50 hover:bg-muted/80 text-foreground/80 hover:text-foreground h-9 w-9 cursor-pointer rounded-md border shadow-xs transition-colors">
              <PanelLeft className="h-4 w-4" />
            </SidebarTrigger>
            <div className="bg-border/50 h-4 w-[1px]" />
            <span className="text-muted-foreground/80 text-xs font-semibold tracking-wider uppercase">
              <I18n>Workspace Dashboard</I18n>
            </span>
          </header>

          <div className="relative flex-1 overflow-x-hidden overflow-y-auto">
            <div className="ui-grid-pattern pointer-events-none absolute inset-x-0 top-0 h-96 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-15" />
            <main className="relative z-10 container-custom py-4 md:py-6 lg:py-8">{children}</main>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
