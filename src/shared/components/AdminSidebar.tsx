"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { Link } from "@/shared/i18n";

import {
  LayoutDashboard,
  Users,
  Briefcase,
  Layers,
  FileText,
  Settings,
  Image as ImageIcon,
  MessageSquare,
  Tag,
  Star,
  Globe,
  Contact,
  Activity,
  Info,
  Calendar,
  HelpCircle,
  FolderOpen,
  Mail,
  Cpu,
  Award,
  Trophy,
  Factory,
  Handshake,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";

import I18n from "@/shared/components/I18n";

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SidebarGroupType {
  label: string;
  items: SidebarItem[];
}

const sidebarGroups: SidebarGroupType[] = [
  {
    label: "Main",
    items: [
      { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
      { name: "Users", href: "/admin/users", icon: Users },
      { name: "Profile Directory", href: "/admin/profiles", icon: Contact },
      { name: "Audit Logs", href: "/admin/audit-logs", icon: Activity },
    ],
  },
  {
    label: "Company",
    items: [
      { name: "About Us", href: "/admin/abouts", icon: Info },
      { name: "Teams", href: "/admin/teams", icon: Users },
      { name: "Team Members", href: "/admin/team-members", icon: Contact },
      { name: "Contact Us", href: "/admin/contacts", icon: Mail },
      { name: "Careers", href: "/admin/careers", icon: Briefcase },
      { name: "Job Applications", href: "/admin/job-applications", icon: FileText },
    ],
  },
  {
    label: "Portfolio",
    items: [
      { name: "Projects", href: "/admin/projects", icon: Briefcase },
      { name: "Services", href: "/admin/services", icon: Layers },
      { name: "Case Studies", href: "/admin/case-studies", icon: FileText },
      { name: "Our Clients", href: "/admin/clients", icon: Users },
      { name: "Partners", href: "/admin/partners", icon: Handshake },
      { name: "Achievements", href: "/admin/achievements", icon: Trophy },
      { name: "Industries", href: "/admin/industries", icon: Factory },
    ],
  },
  {
    label: "Content",
    items: [
      { name: "Blogs", href: "/admin/blogs", icon: FileText },
      { name: "Categories", href: "/admin/categories", icon: FolderOpen },
      { name: "Media Settings", href: "/admin/media", icon: ImageIcon },
      { name: "Galleries", href: "/admin/galleries", icon: ImageIcon },
      { name: "Events", href: "/admin/events", icon: Calendar },
      { name: "Newsletters", href: "/admin/newsletters", icon: Mail },
    ],
  },
  {
    label: "Engagement",
    items: [
      { name: "Testimonials", href: "/admin/testimonials", icon: Star },
      { name: "Quotes", href: "/admin/quotes", icon: MessageSquare },
      { name: "FAQs", href: "/admin/faqs", icon: HelpCircle },
      { name: "Tags", href: "/admin/tags", icon: Tag },
    ],
  },
  {
    label: "Expertise",
    items: [
      { name: "Skills", href: "/admin/skills", icon: Award },
      { name: "Specializations", href: "/admin/specializations", icon: Award },
      { name: "Technologies", href: "/admin/technologies", icon: Cpu },
    ],
  },
  {
    label: "System",
    items: [
      { name: "Site Infos", href: "/admin/site-info", icon: Settings },
      { name: "Heroes", href: "/admin/heroes", icon: Globe },
    ],
  },
];

export function AdminSidebar({ userRole }: { userRole?: string }) {
  const pathname = usePathname();
  const locale = useLocale();

  const normalizedPath = React.useMemo(() => {
    if (!pathname) return "/admin";

    let clean = pathname.replace(new RegExp(`^/${locale}`), "");
    if (!clean) clean = "/";
    if (clean.length > 1 && clean.endsWith("/")) {
      clean = clean.slice(0, -1);
    }

    return clean;
  }, [pathname, locale]);

  const checkIsActive = React.useCallback(
    (href: string) => {
      const cleanHref = href.length > 1 && href.endsWith("/") ? href.slice(0, -1) : href;

      if (cleanHref === "/admin") {
        return normalizedPath === "/admin";
      }

      return (
        normalizedPath === cleanHref || normalizedPath.startsWith(`${cleanHref}/`)
      );
    },
    [normalizedPath]
  );

  return (
    <Sidebar collapsible="icon" className="border-border bg-card/60 border-r backdrop-blur-xs">
      <SidebarHeader className="p-4">
        <div className="border-border bg-muted/40 animate-in fade-in flex flex-col gap-0.5 rounded-none border px-3 py-3 shadow-2xs duration-200 group-data-[collapsible=icon]:hidden sm:rounded-lg">
          <p className="text-primary text-xs font-black tracking-[0.22em] uppercase">
            <I18n>Admin Dashboard</I18n>
          </p>
          <p className="text-muted-foreground truncate text-xs leading-tight">
            <I18n>Manage platform and content</I18n>
          </p>
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-1 px-2 pb-4">
        {userRole === "EMPLOYEE" ? (
          <SidebarGroup>
            <SidebarGroupLabel className="text-muted-foreground/70 px-3 text-xs font-bold tracking-[0.2em] uppercase">
              <I18n>Personal</I18n>
            </SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                {(() => {
                  const active = checkIsActive("/admin/profiles/me");
                  return (
                    <SidebarMenuButton
                      isActive={active}
                      tooltip="My Profile"
                      className={cn(
                        "p-0 overflow-hidden transition-all",
                        active
                          ? "bg-primary/10 text-primary font-bold border-l-2 border-primary"
                          : "hover:bg-muted/70 text-muted-foreground"
                      )}
                    >
                      <Link
                        href="/admin/profiles/me"
                        className="flex h-9 w-full items-center justify-start gap-2.5 px-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
                      >
                        <Contact className={cn("h-4 w-4 shrink-0 transition-colors", active && "text-primary")} />
                        <span className="truncate text-xs tracking-wide group-data-[collapsible=icon]:hidden">
                          <I18n>My Profile</I18n>
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  );
                })()}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        ) : (
          sidebarGroups.map((group, groupIdx) => (
            <SidebarGroup key={groupIdx} className="space-y-0.5 py-1">
              <SidebarGroupLabel className="text-muted-foreground/60 h-6 px-3 text-xs font-black tracking-[0.22em] uppercase group-data-[collapsible=icon]:hidden">
                <I18n>{group.label}</I18n>
              </SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => {
                  const active = checkIsActive(item.href);
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={item.name}
                        className={cn(
                          "p-0 overflow-hidden transition-all",
                          active
                            ? "bg-primary/15 text-primary font-bold border-l-2 border-primary shadow-2xs"
                            : "hover:bg-muted/70 text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <Link
                          href={item.href}
                          className="flex h-9 w-full items-center justify-start gap-2.5 px-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
                        >
                          <item.icon
                            className={cn(
                              "h-4 w-4 shrink-0 transition-colors",
                              active ? "text-primary" : "text-muted-foreground"
                            )}
                          />
                          <span className="truncate text-xs tracking-wide group-data-[collapsible=icon]:hidden">
                            <I18n>{item.name}</I18n>
                          </span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroup>
          ))
        )}
      </SidebarContent>
    </Sidebar>
  );
}