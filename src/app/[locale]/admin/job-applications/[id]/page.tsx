"use client";

import {
  useDeleteJobApplication,
  useJobApplication,
  useUpdateJobApplicationStatus,
} from "@/features/career";
import { Select, StateScreen, RecordMetadataCard } from "@/shared/components";
import { Link, useRouter } from "@/shared/i18n";
import { CalendarDays, Inbox, Trash2, Mail, Phone, ExternalLink, BriefcaseBusiness, FileText, LayoutTemplate, Clock } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";

export default function AdminJobApplicationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, error } = useJobApplication(id);
  const updateStatus = useUpdateJobApplicationStatus();
  const deleteApplication = useDeleteJobApplication();

  if (isLoading) return <StateScreen state="loading" title="Loading Application Details" compact />;

  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Application Not Found" compact />;

  const application = data.data;

  const handleStatusChange = async (status: string | null) => {
    if (!status) return;
    await updateStatus.mutateAsync({ id, data: { status: status } });
  };

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this job application? This action cannot be undone.")) {
      await deleteApplication.mutateAsync(id);
      router.push("/admin/job-applications");
    }
  };

  const metaItems = [
    ["Applicant Email", application.email],
    ["Phone Number", application.phone || "Not provided"],
    ["Application Date", new Date(application.createdAt).toLocaleString()],
    ["Last Updated", new Date(application.updatedAt).toLocaleString()],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Inbox}
        eyebrow={<I18n>Candidate Review</I18n>}
        title={application.name}
        description={`Applied for ${application.career?.title || 'Unknown Position'}`}
        actions={
          <>
            <Select
              value={application.status}
              onValueChange={handleStatusChange}
              options={[
                { value: "PENDING", label: "PENDING" },
                { value: "REVIEWED", label: "REVIEWED" },
                { value: "SHORTLISTED", label: "SHORTLISTED" },
                { value: "REJECTED", label: "REJECTED" },
                { value: "HIRED", label: "HIRED" },
              ]}
              className="min-w-[180px] h-10 shadow-sm"
              ariaLabel="Job application status"
            />
            <Button
              variant="outline"
              onClick={handleDelete}
              disabled={deleteApplication.isPending}
              className="bg-destructive/10 border-destructive/20 text-destructive hover:bg-destructive/20 ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              <I18n>Delete</I18n>
            </Button>
            <Button
              variant="outline"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Link href={application.careerId ? `/admin/careers/${application.careerId}` : "/admin/job-applications"}>
                <I18n>Back</I18n>
              </Link>
            </Button>
          </>
        }
        badges={
          <>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-widest border shadow-sm
              ${application.status === 'PENDING' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : ''}
              ${application.status === 'REVIEWED' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : ''}
              ${application.status === 'SHORTLISTED' ? 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20' : ''}
              ${application.status === 'REJECTED' ? 'bg-destructive/10 text-destructive border-destructive/20' : ''}
              ${application.status === 'HIRED' ? 'bg-success/10 text-success border-success/20' : ''}
            `}>
              {application.status}
            </span>
            <span className="text-muted-foreground bg-muted/50 border-border/30 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium">
              <Clock className="h-3 w-3" />
              {new Date(application.createdAt).toLocaleDateString()}
            </span>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] xl:grid-cols-[1fr_0.7fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        
        {/* Left Column: Cover Letter & Reading Pane */}
        <div className="space-y-6 flex flex-col h-full">
          <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-8 shadow-sm backdrop-blur-xs flex-grow flex flex-col">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-foreground text-lg font-bold tracking-tight">
                  <I18n>Cover Letter</I18n>
                </h2>
                <p className="text-muted-foreground text-sm font-medium mt-0.5">Applicant's message</p>
              </div>
            </div>
            
            <div className="prose dark:prose-invert text-foreground/90 max-w-none text-base leading-relaxed whitespace-pre-wrap flex-grow bg-background/30 rounded-xl p-6 border border-border/30">
              {application.coverLetter ? (
                application.coverLetter
              ) : (
                <span className="text-muted-foreground italic flex items-center justify-center h-full min-h-32">
                  No cover letter provided.
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Metadata & Resume */}
        <div className="space-y-6">
          {/* Resume Document Card */}
          <div className="border-border/70 bg-primary/5 rounded-none sm:rounded-xl border p-6 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:bg-primary/20 transition-colors"></div>
            
            <div className="relative z-10">
              <h2 className="text-primary text-[10px] font-black tracking-[0.2em] uppercase mb-4">
                <I18n>Attachment</I18n>
              </h2>
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-background border border-border w-12 h-16 rounded shadow-sm flex items-center justify-center shrink-0 group-hover:border-primary/50 transition-colors">
                  <LayoutTemplate className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-foreground font-bold text-lg leading-tight mb-1">Resume / CV</h3>
                  <p className="text-muted-foreground text-xs font-medium">Provided by {application.name}</p>
                </div>
              </div>
              
              {application.resumeUrl ? (
                <a 
                  href={application.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-[1.02] inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold shadow-soft transition-all"
                >
                  <I18n>View Document</I18n>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <div className="bg-muted text-muted-foreground border border-border/50 inline-flex w-full items-center justify-center rounded-none sm:rounded-xl px-5 py-3.5 text-sm font-bold opacity-70">
                  <I18n>Not Provided</I18n>
                </div>
              )}
            </div>
          </div>

          <RecordMetadataCard
            title="Applicant Details"
            items={metaItems.map(([label, value]) => ({ label, value: String(value) }))}
          />
          
          <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-sm backdrop-blur-xs space-y-4">
             <h2 className="text-foreground mb-4 text-xs font-bold tracking-[0.15em] uppercase border-b border-border/50 pb-3">
                <I18n>Quick Contacts</I18n>
              </h2>
              <div className="flex flex-col gap-3">
                <a href={`mailto:${application.email}`} className="flex items-center gap-3 text-sm font-medium text-muted-foreground hover:text-primary transition-colors bg-background/50 border border-border/30 p-3 rounded-none sm:rounded-xl">
                  <Mail className="w-4 h-4" />
                  {application.email}
                </a>
                {application.phone && (
                  <a href={`tel:${application.phone}`} className="flex items-center gap-3 text-sm font-medium text-muted-foreground hover:text-primary transition-colors bg-background/50 border border-border/30 p-3 rounded-none sm:rounded-xl">
                    <Phone className="w-4 h-4" />
                    {application.phone}
                  </a>
                )}
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
