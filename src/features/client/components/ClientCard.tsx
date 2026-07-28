"use client";
import Image from "next/image";
import { ChevronRight, Globe } from "lucide-react";

import { cn } from "@/lib/utils";
import { cardVariants } from "@/shared/components/card-variants";
import { type VariantProps } from "class-variance-authority";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Client } from "../types/client.types";

interface ClientCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  client: Client;
  logoAlt?: string;
  hide?: boolean;
}

export function ClientCard({
  client,
  logoAlt,
  hide,
  variant,
  size,
  className,
  ...props
}: ClientCardProps) {
  if (hide) return null;
  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      <div className="mb-5 flex min-w-0 flex-1 flex-col items-center justify-center">
        {client.logo ? (
          <div className="relative mb-6 h-24 w-40 overflow-hidden">
            <Image
              src={client.logo}
              alt={logoAlt || client.title}
              fill
              unoptimized
              className="rounded-md object-contain transition duration-500 group-hover:scale-105"
            />
          </div>
        ) : null}

        <h3 className="text-foreground line-clamp-2 min-h-[3rem] text-center text-lg leading-6 font-bold">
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

      <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-3">
        <div className="flex flex-wrap gap-2">
          {client.status === "PUBLISHED" ? (
            <span className="border-success/20 bg-success/10 text-success rounded-full border px-3 py-1 text-xs font-semibold">
              <I18n>Active</I18n>
            </span>
          ) : (
            <span className="border-warning/20 bg-warning/10 text-warning rounded-full border px-3 py-1 text-xs font-semibold">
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
