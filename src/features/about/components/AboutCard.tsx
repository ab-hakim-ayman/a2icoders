import { cn } from "@/lib/utils";
import { cardVariants } from "@/shared/components/card-variants";
import { type VariantProps } from "class-variance-authority";
import Image from "next/image";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { About } from "../types/about.types";

interface AboutCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "about">, VariantProps<typeof cardVariants> {
  about: About;
  hide?: boolean;
}

export function AboutCard({ about, hide, variant, size, className, ...props }: AboutCardProps) {
  if (hide) return null;
  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      {about.heroImage && (
        <div className="bg-muted relative h-48 overflow-hidden">
          <Image
            src={about.heroImage}
            alt={about.title}
            fill
            unoptimized
            className="rounded-none object-cover transition duration-500 group-hover:scale-[1.03] sm:rounded-md"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-foreground mb-2 line-clamp-2 min-h-[3rem] text-xl font-bold">
          {about.title}
        </h3>

        {about.shortDesc && (
          <p className="text-muted-foreground mt-3 line-clamp-3 text-sm leading-7">
            {about.shortDesc}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          {about.status === "PUBLISHED" ? (
            <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold">
              <I18n>Published</I18n>
            </span>
          ) : (
            <span className="bg-secondary/10 text-secondary-foreground border-border inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold">
              <I18n>Draft</I18n>
            </span>
          )}
          {about.status === "ARCHIVED" && (
            <span className="bg-muted text-muted-foreground border-border inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold">
              <I18n>Archived</I18n>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
