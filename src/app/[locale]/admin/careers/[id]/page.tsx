import { BriefcaseBusiness, CalendarDays, MapPin, Clock, Eye, Download, Users } from "lucide-react";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { careerService } from "@/features/career/server";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewCareerPage({ params }: PageProps) {
  const { locale, id } = await params;

  let career;
  let applicationsResult;
  try {
    career = await careerService.getById(id);
    applicationsResult = await careerService.getApplications({ page: 1, limit: 50, careerId: id });
  } catch {
    notFound();
  }

  if (!career) {
    return <StateScreen state="notFound" title="Career record not found" compact />;
  }

  const applications = applicationsResult?.data || [];
  const applicationsCount = (applicationsResult as any)?.meta?.total || applications.length;

  const meta = [
    ["Slug", career.slug],
    ["Location", career.location],
    ["Type", career.type.replace(/_/g, " ")],
    ["Salary Range", career.salaryRange || "N/A"],
    [
      "Application Deadline",
      career.applicationDeadline ? new Date(career.applicationDeadline).toLocaleString() : "N/A",
    ],
    ["Open", career.isOpen ? "Yes" : "No"],
    ["Order", String(career.order)],
    ["Published", career.status === "PUBLISHED" ? "Yes" : "No"],
    ["Created", new Date(career.createdAt).toLocaleString()],
    ["Updated", new Date(career.updatedAt).toLocaleString()],
    [
      "Created by",
      career.createdBy?.profile?.fullName ||
        career.createdBy?.name ||
        career.createdBy?.email ||
        "N/A",
    ],
    [
      "Updated by",
      career.updatedBy?.profile?.fullName ||
        career.updatedBy?.name ||
        career.updatedBy?.email ||
        "N/A",
    ],
    ["Published At", career.publishedAt ? new Date(career.publishedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={BriefcaseBusiness}
        eyebrow={<I18n>Career Details Workspace</I18n>}
        title={<>{career.title}</>}
        description={career.shortDesc}
        actions={
          <>
            <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
              <Link href={`/admin/careers/${career.id}/edit`}>
                <BriefcaseBusiness className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Link href="/admin/careers">
                <CalendarDays className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Link>
            </Button>
          </>
        }
        badges={
          <>
            <StatusBadge status={career.status as any} />
            {career.isOpen && (
              <span className="bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium">
                <I18n>Open</I18n>
              </span>
            )}
            <span className="text-muted-foreground bg-muted/50 border-border/30 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium">
              <MapPin className="h-3 w-3" />
              {career.location}
            </span>
            <span className="text-muted-foreground bg-muted/50 border-border/30 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium">
              <Clock className="h-3 w-3" />
              {career.type.replace(/_/g, " ")}
            </span>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />

          {career.salaryRange && (
            <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-4">
              <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                <I18n>Salary Range</I18n>
              </p>
              <p className="text-foreground/90 text-sm font-medium">{career.salaryRange}</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {/* Applications Data Table */}
          <div className="border-border/70 bg-card/60 rounded-none sm:rounded-lg border shadow-sm backdrop-blur-xs flex flex-col overflow-hidden">
            <div className="border-b border-border/70 p-6 flex justify-between items-center bg-surface-elevated">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h2 className="text-foreground text-sm font-bold tracking-wider uppercase">
                    <I18n>Recent Applications</I18n>
                  </h2>
                  <p className="text-muted-foreground text-xs font-medium mt-0.5">{applicationsCount} total applications</p>
                </div>
              </div>
              <Link 
                href={`/admin/job-applications?careerId=${career.id}`}
                className="text-primary hover:text-primary-hover text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <I18n>View All</I18n>
              </Link>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/30 text-muted-foreground text-[10px] font-bold uppercase tracking-widest border-b border-border/50">
                  <tr>
                    <th className="px-6 py-4 font-semibold"><I18n>Applicant</I18n></th>
                    <th className="px-6 py-4 font-semibold"><I18n>Status</I18n></th>
                    <th className="px-6 py-4 font-semibold"><I18n>Applied</I18n></th>
                    <th className="px-6 py-4 text-right font-semibold"><I18n>Action</I18n></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50 bg-background/20">
                  {applications.length > 0 ? (
                    applications.slice(0, 10).map((app: any) => (
                      <tr key={app.id} className="hover:bg-muted/30 transition-colors group">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{app.name}</div>
                          <div className="text-xs text-muted-foreground mt-0.5">{app.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border
                            ${app.status === 'PENDING' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : ''}
                            ${app.status === 'REVIEWED' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : ''}
                            ${app.status === 'SHORTLISTED' ? 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20' : ''}
                            ${app.status === 'REJECTED' ? 'bg-destructive/10 text-destructive border-destructive/20' : ''}
                            ${app.status === 'HIRED' ? 'bg-success/10 text-success border-success/20' : ''}
                          `}>
                            {app.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-muted-foreground text-xs font-medium">
                          {new Date(app.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <Link 
                            href={`/admin/job-applications/${app.id}`}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-border/80 bg-surface-elevated text-foreground ui-card-hover shadow-sm transition-all"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground text-sm font-medium">
                        <I18n>No applications received for this position yet.</I18n>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Job Description (Moved below applications) */}
          {career.contentJson && (
            <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-sm backdrop-blur-xs">
              <h2 className="text-foreground mb-4 text-sm font-bold tracking-wider uppercase">
                <I18n>Job Description</I18n>
              </h2>
              <div className="prose dark:prose-invert text-foreground/90 max-w-none text-sm leading-relaxed">
                <p className="text-muted-foreground italic">
                  <I18n>Content managed via the rich text editor.</I18n>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
