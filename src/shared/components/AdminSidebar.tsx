"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useCurrentUser, useLogout } from "@/features/auth";
import LanguageSwitcher from "@/shared/i18n/components/LanguageSwitcher";
import { ThemeToggle } from "@/shared/theme";
import { useLocale } from "next-intl";
import Image from "next/image";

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
  LogOut,
  ChevronsUpDown,
  UserCheck,
  Handshake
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
  SidebarFooter,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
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

function getInitials(name?: string | null, email?: string | null) {
  const source = (name || email || "A2I").trim();
  return source
    .split(/\s+/)
    .slice(0, 2)
    .map((item) => item[0]?.toUpperCase() ?? "")
    .join("");
}

function SidebarAvatar({
  src,
  name,
  email,
}: {
  src?: string | null;
  name?: string | null;
  email?: string | null;
}) {
  const initials = getInitials(name, email);
  return (
    <div className="border-border bg-muted/80 relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-md border text-[10px] font-bold select-none">
      {src ? (
        <Image
          src={src}
          alt={name || email || "Avatar"}
          fill
          sizes="24px"
          unoptimized
          className="object-cover"
        />
      ) : (
        <span className="text-muted-foreground">{initials}</span>
      )}
    </div>
  );
}

export function AdminSidebar({ userRole }: { userRole?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();

  const { data: userData } = useCurrentUser();
  const logout = useLogout();
  const currentUser = userData?.data?.user;
  const profileName = currentUser?.profile?.fullName || currentUser?.name || currentUser?.email;
  const profileAvatar = currentUser?.profile?.avatar || currentUser?.avatar;
  const profileLabel = currentUser?.profile?.designation || currentUser?.role || "Admin";

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname.endsWith("/admin");
    }
    return pathname.includes(href);
  };

  const handleLogout = async () => {
    await logout.mutateAsync();
    router.push("/" + locale + "/login");
  };

  const navigateTo = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    router.push(href);
  };

  return (
    <Sidebar collapsible="icon" className="border-border/70 bg-card/60 border-r backdrop-blur-xs">
      <SidebarHeader className="p-3">
        <div className="border-border/70 bg-muted/40 animate-in fade-in flex flex-col gap-0.5 rounded-none sm:rounded-lg border px-3 py-2.5 shadow-2xs duration-200 group-data-[collapsible=icon]:hidden">
          <p className="text-primary text-[10px] font-black tracking-[0.22em] uppercase">
            <I18n>Admin Dashboard</I18n>
          </p>
          <p className="text-muted-foreground truncate text-[11px] leading-tight">
            <I18n>Manage platform and content</I18n>
          </p>
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-1 px-2 pb-2">
        {userRole === "EMPLOYEE" ? (
          <SidebarGroup>
            <SidebarGroupLabel className="text-muted-foreground/70 px-3 text-[10px] font-bold tracking-[0.2em] uppercase">
              <I18n>Personal</I18n>
            </SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={isActive("/admin/profiles/me")}
                  tooltip="My Profile"
                  onClick={(e) => navigateTo(e, "/" + locale + "/admin/profiles/me")}
                  className="data-[active=true]:bg-primary/10 data-[active=true]:text-primary hover:bg-muted/70 flex h-9 w-full cursor-pointer items-center justify-start gap-2.5 rounded-md px-2.5 transition-all group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
                >
                  <Contact className="h-4 w-4 shrink-0 transition-colors" />
                  <span className="truncate text-xs font-semibold tracking-wide group-data-[collapsible=icon]:hidden">
                    <I18n>My Profile</I18n>
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        ) : (
          sidebarGroups.map((group, groupIdx) => (
            <SidebarGroup key={groupIdx} className="space-y-0.5 py-1">
              <SidebarGroupLabel className="text-muted-foreground/60 h-6 px-3 text-[9px] font-black tracking-[0.22em] uppercase group-data-[collapsible=icon]:hidden">
                <I18n>{group.label}</I18n>
              </SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => {
                  const active = isActive(item.href);
                  const targetHref = "/" + locale + item.href;
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={item.name}
                        onClick={(e) => navigateTo(e, targetHref)}
                        className="data-[active=true]:bg-primary/10 data-[active=true]:text-primary hover:bg-muted/70 flex h-9 w-full cursor-pointer items-center justify-start gap-2.5 rounded-md px-2.5 transition-all group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
                      >
                        <item.icon className="h-4 w-4 shrink-0 transition-colors" />
                        <span className="truncate text-xs font-semibold tracking-wide group-data-[collapsible=icon]:hidden">
                          <I18n>{item.name}</I18n>
                        </span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroup>
          ))
        )}
      </SidebarContent>

      <SidebarFooter className="border-border/40 bg-card/40 gap-1.5 border-t p-2">
        <div className="bg-muted/30 flex items-center justify-between gap-1 rounded-none sm:rounded-lg px-1.5 py-1 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-0">
          <div className="origin-center transition-transform group-data-[collapsible=icon]:scale-90">
            <ThemeToggle />
          </div>
          <div className="origin-right scale-90 group-data-[collapsible=icon]:hidden">
            <LanguageSwitcher side="top" />
          </div>
        </div>

        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="hover:bg-muted/70 flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2 transition-all group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
            >
              <div className="flex min-w-0 items-center gap-2">
                <SidebarAvatar src={profileAvatar} name={profileName} email={currentUser?.email} />
                <div className="flex min-w-0 flex-col text-left group-data-[collapsible=icon]:hidden">
                  <span className="text-foreground truncate text-xs leading-tight font-bold">
                    {profileName}
                  </span>
                  <span className="text-primary mt-0.5 text-[9px] leading-none font-black tracking-wider uppercase">
                    {profileLabel}
                  </span>
                </div>
              </div>
              <ChevronsUpDown className="text-muted-foreground/60 h-3.5 w-3.5 shrink-0 group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>

            <SidebarMenuSub className="border-border/50 bg-popover/50 mt-1 rounded-lg p-1 shadow-xs backdrop-blur-xs">
              <SidebarMenuSubItem>
                <SidebarMenuSubButton
                  href={"/" + locale + "/admin/profiles/me"}
                  onClick={(e) => navigateTo(e, "/" + locale + "/admin/profiles/me")}
                  className="flex w-full cursor-pointer items-center gap-2 text-xs font-semibold"
                >
                  <UserCheck className="text-muted-foreground h-3.5 w-3.5" />
                  <I18n>My Profile</I18n>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>

              <SidebarMenuSubItem>
                <SidebarMenuSubButton
                  onClick={handleLogout}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                >
                  <span className="flex w-full items-center gap-2 text-xs font-bold">
                    <LogOut className="h-3.5 w-3.5" />
                    <I18n>Logout</I18n>
                  </span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
