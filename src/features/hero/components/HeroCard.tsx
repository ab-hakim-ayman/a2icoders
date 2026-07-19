import Image from "next/image";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Hero } from "../types/hero.types";

interface HeroCardProps {
  hero: Hero;
}

export function HeroCard({ hero }: HeroCardProps) {
  return (
    <article className="border-border bg-card group ui-card-hover flex flex-col overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
      <div className="bg-muted/30 relative h-40 overflow-hidden">
        <div className="from-primary/10 absolute inset-0 bg-linear-to-br to-transparent" />

        {hero.heroImage && (
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <Image
              src={hero.heroImage}
              alt={hero.title}
              width={100}
              height={100}
              unoptimized
              className="max-h-full object-contain drop-shadow-md rounded-md"
            />
          </div>
        )}
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-5">
        <h3 className="text-foreground mb-1 text-lg font-semibold">{hero.title}</h3>
        <p className="text-primary mb-3 text-sm font-medium">{hero.shortDesc}</p>

        <div className="border-border mt-auto flex items-center justify-between border-t pt-4">
          <div className="flex gap-2">
            {hero.isActive && (
              <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium">
                <I18n>Active</I18n>
              </span>
            )}
            {hero.status === "PUBLISHED" ? (
              <span className="bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium">
                <I18n>Published</I18n>
              </span>
            ) : hero.status === "ARCHIVED" ? (
              <span className="bg-destructive/10 text-destructive border-destructive/20 inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium">
                <I18n>Archived</I18n>
              </span>
            ) : (
              <span className="bg-warning/10 text-warning border-warning/20 inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium">
                <I18n>Draft</I18n>
              </span>
            )}
          </div>

          <Link
            href={"/admin/heroes/" + hero.id}
            className="text-muted-foreground hover:text-primary text-xs font-medium"
          >
            <I18n>Manage</I18n>
          </Link>
        </div>
      </div>
    </article>
  );
}
