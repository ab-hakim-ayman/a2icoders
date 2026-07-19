import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, Star } from "lucide-react";
import { notFound } from "next/navigation";
import { Link } from "@/shared/i18n";
import { testimonialService } from "@/features/testimonial/server";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getTestimonial(id: string) {
  const testimonial = await testimonialService.getById(id);
  if (testimonial.status !== "PUBLISHED") notFound();
  return testimonial;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const testimonial = await getTestimonial(id);
    return {
      title: "Meta Title",
      description: testimonial.message ?? "",
    };
  } catch {
    return { title: "Meta Title Fallback" };
  }
}

export default async function PublicTestimonialDetailPage({ params }: PageProps) {
  const { id } = await params;
  const testimonial = await getTestimonial(id).catch(() => notFound());

  return (
    <article className="bg-muted">
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/testimonials"
        backLabel="Testimonials"
        eyebrow="Client Success"
        title={testimonial.authorName ?? "Client Testimonial"}
        description={testimonial.message ?? "Discover how we helped our clients achieve their goals."}
        badges={[]}
        stats={[
          { label: "Rating", value: String(testimonial.rating ?? 5) + "/5" },
          { label: "Position", value: testimonial.authorPosition ?? "Client" },
        ]}
        videoSrc={undefined}
        imageSrc={testimonial.authorImage ?? undefined}
        imageAlt={`${testimonial.authorName ?? "Client"} portrait`}
        imagePosition="center"
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="border-border/70 bg-background/50 text-foreground/70 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm">
            <Star className="text-warning h-4 w-4 fill-current" />
            {testimonial.rating ?? 0}
          </span>
          <span className="border-border/70 bg-background/50 text-foreground/70 inline-flex items-center rounded-full border px-4 py-2 text-sm">
            {testimonial.authorPosition}
          </span>
        </div>
      </FeatureDetailsBanner>
    </article>
  );
}
