import { cn } from "@/lib/utils";
import { cardVariants } from "@/shared/components/card-variants";
import { type VariantProps } from "class-variance-authority";
import Image from "next/image";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Hero } from "../types/hero.types";

interface HeroCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  hero: Hero;
  hide?: boolean;
}

export function HeroCard({ hero, hide, variant, size, className, ...props }: HeroCardProps) {
  if (hide) return null;
  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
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
              className="max-h-full rounded-md object-contain drop-shadow-md"
            />
          </div>
        )}
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-6">
        <h3 className="text-foreground mb-1 line-clamp-2 min-h-[3rem] text-lg font-bold">
          {hero.title}
        </h3>
        <p className="text-primary mb-3 text-sm font-medium">{hero.shortDesc}</p>

        <div className="border-border mt-auto flex items-center justify-between gap-3 pt-3">
          <div className="flex gap-2">
            {hero.isActive && (
              <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
                <I18n>Active</I18n>
              </span>
            )}
            {hero.status === "PUBLISHED" ? (
              <span className="bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
                <I18n>Published</I18n>
              </span>
            ) : hero.status === "ARCHIVED" ? (
              <span className="bg-destructive/10 text-destructive border-destructive/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
                <I18n>Archived</I18n>
              </span>
            ) : (
              <span className="bg-warning/10 text-warning border-warning/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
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
