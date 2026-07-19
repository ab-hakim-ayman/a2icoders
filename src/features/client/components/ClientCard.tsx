"use client";
import Image from "next/image";
import { ChevronRight, Globe } from "lucide-react";

import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Client } from "../types/client.types";

interface ClientCardProps {
  client: Client;
  logoAlt?: string;
}

export function ClientCard({ client, logoAlt }: ClientCardProps) {
  return (
    <article className="group hover:border-border-strong border-border bg-card hover:bg-muted relative flex h-full min-h-[320px] w-full flex-col overflow-hidden border p-5 shadow-sm transition-all duration-300 hover:translate-y-[-2px] hover:shadow-md">
      <div className="mb-5 flex min-w-0 flex-1 flex-col items-center justify-center">
        {client.logo ? (
          <div className="relative mb-6 h-24 w-40 overflow-hidden">
            <Image
              src={client.logo}
              alt={logoAlt || client.title}
              fill
              unoptimized
              className="object-contain transition duration-500 group-hover:scale-105 rounded-md"
            />
          </div>
        ) : null}

        <h3 className="text-foreground line-clamp-1 text-center text-lg leading-6 font-semibold">
          <Link
            href={`/clients/${client.id}`}
            className="hover:text-primary before:absolute before:inset-0 before:content-['']"
          >
            {client.title}
          </Link>
        </h3>

        {client.website && (
          <div className="text-muted-foreground mt-2 flex items-center justify-center gap-1.5 text-sm">
            <Globe className="h-3.5 w-3.5" />
            <span className="truncate">{client.website.replace(/^https?:\/\//, "")}</span>
          </div>
        )}
      </div>

      <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap gap-2">
          {client.status === "PUBLISHED" ? (
            <span className="border-success/20 bg-success/10 text-success rounded-full border px-2.5 py-1 text-[10px] font-semibold">
              <I18n>Active</I18n>
            </span>
          ) : (
            <span className="border-warning/20 bg-warning/10 text-warning rounded-full border px-2.5 py-1 text-[10px] font-semibold">
              <I18n>Inactive</I18n>
            </span>
          )}
        </div>

        <Link
          href={`/clients/${client.id}`}
          className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
        >
          <I18n>View details</I18n>
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
