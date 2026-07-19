"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { useSubmitJobApplication } from "../hooks/useCareer";

interface ApplicationFormProps {
  careerId: string;
}

export function ApplicationForm({ careerId }: ApplicationFormProps) {
  const submitApplication = useSubmitJobApplication();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resumeUrl: "",
    coverLetter: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitApplication.mutateAsync({
        careerId,
        ...formData,
        phone: formData.phone || null,
        resumeUrl: formData.resumeUrl || null,
        coverLetter: formData.coverLetter || null,
      } as any);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Failed to securely stream parameters. Please review network metrics.");
    }
  };

  if (submitted) {
    return (
      <div className="bg-primary/5 border border-primary/10 rounded-lg p-8 text-center flex flex-col items-center">
        <CheckCircle2 className="w-12 h-12 text-primary mb-4" />
        <h3 className="text-xl font-bold text-foreground mb-1.5"><I18n>Application Logged Successfully</I18n></h3>
        <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
          Your capability matrix has been piped into our triage ecosystem. Our human resource schedulers will review and resolve updates shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black tracking-widest uppercase text-muted-foreground ml-1">Full Name *</label>
          <input
            className="border-border/80 bg-background text-foreground placeholder:text-muted-foreground/60 focus:ring-primary/10 h-10 block w-full rounded-none sm:rounded-sm border px-4 text-xs font-medium shadow-2xs transition-all focus:outline-hidden focus:ring-2"
            placeholder="Jane Doe"
            value={formData.name}
            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black tracking-widest uppercase text-muted-foreground ml-1">Email Address *</label>
          <input
            className="border-border/80 bg-background text-foreground placeholder:text-muted-foreground/60 focus:ring-primary/10 h-10 block w-full rounded-none sm:rounded-sm border px-4 text-xs font-medium shadow-2xs transition-all focus:outline-hidden focus:ring-2"
            type="email"
            placeholder="jane@example.com"
            value={formData.email}
            onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black tracking-widest uppercase text-muted-foreground ml-1">Phone Number</label>
          <input
            className="border-border/80 bg-background text-foreground placeholder:text-muted-foreground/60 focus:ring-primary/10 h-10 block w-full rounded-none sm:rounded-sm border px-4 text-xs font-medium shadow-2xs transition-all focus:outline-hidden focus:ring-2"
            placeholder="+880 1700-000000"
            value={formData.phone}
            onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black tracking-widest uppercase text-muted-foreground ml-1">Resume / Portfolio URL *</label>
          <input
            className="border-border/80 bg-background text-foreground placeholder:text-muted-foreground/60 focus:ring-primary/10 h-10 block w-full rounded-none sm:rounded-sm border px-4 text-xs font-medium shadow-2xs transition-all focus:outline-hidden focus:ring-2"
            placeholder="https://github.com/janedoe"
            value={formData.resumeUrl}
            onChange={(e) => setFormData((p) => ({ ...p, resumeUrl: e.target.value }))}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black tracking-widest uppercase text-muted-foreground ml-1">Cover Letter Tokens</label>
        <textarea
          className="border-border/80 bg-background text-foreground placeholder:text-muted-foreground/60 focus:ring-primary/10 block min-h-36 w-full rounded-none sm:rounded-sm border px-4 py-3 text-xs font-medium shadow-2xs transition-all focus:outline-hidden focus:ring-2 resize-y"
          placeholder="Briefly state your core technical specializations and infrastructure accomplishments..."
          value={formData.coverLetter}
          onChange={(e) => setFormData((p) => ({ ...p, coverLetter: e.target.value }))}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitApplication.isPending}
          className="bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 inline-flex w-full items-center justify-center gap-2 rounded-md h-10 text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-xs"
        >
          {submitApplication.isPending ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
              <I18n>Syncing Payload...</I18n>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <I18n>Dispatch Credentials</I18n>
            </>
          )}
        </button>
      </div>
    </form>
  );
}