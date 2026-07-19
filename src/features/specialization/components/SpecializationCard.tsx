import Image from "next/image";
import type { Specialization } from "../types/specialization.types";

interface SpecializationCardProps {
  specialization: Specialization;
}

function isImageLike(value: string | null | undefined) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value);
}

export function SpecializationCard({ specialization }: SpecializationCardProps) {
  const isImage = isImageLike(specialization.icon);

  return (
    <div className="group hover:border-primary border-border bg-card rounded-none sm:rounded-lg border p-8 shadow-lg transition-all duration-300 hover:shadow-xl">
      <div className="text-primary relative mb-6 flex h-16 w-16 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110 text-3xl font-bold">
        {isImage ? (
          <Image
            src={specialization.icon || ""}
            alt={specialization.title}
            fill
            sizes="64px"
            unoptimized
            className="object-contain p-1 rounded-md"
          />
        ) : (
          <span>{specialization.icon || "🚀"}</span>
        )}
      </div>
      <h3 className="group-hover:text-primary text-foreground mb-3 text-xl font-bold transition-colors tracking-tight">
        {specialization.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed text-sm">
        {specialization.shortDesc}
      </p>
    </div>
  );
}
