import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { careerService } from "@/features/career/server";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { ApplicationForm } from "@/features/career"; // 🔧 আপনার কাস্টম ফর্ম ইম্পোর্ট
import { BriefcaseBusiness } from "lucide-react";
import I18n from "@/shared/components/I18n";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const career = await careerService.getBySlug(slug);
    return {
      title: `Apply: ${career.title} | A2ICoders Portal`,
      description: `Secure deployment intake gateway for the ${career.title} operation block.`,
    };
  } catch {
    return { title: "Gateway Gateway Closed" };
  }
}

export default async function CareerApplyPage({ params }: PageProps) {
  const { slug } = await params;
  
  let career;
  try {
    career = await careerService.getBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <article className="bg-background text-foreground min-h-screen w-full pb-24">
      {/* 🚀 ১২টি মেটাডাটা প্রপস সম্পূর্ণ ব্যানার কভার */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref={`/careers/${slug}`}
        backLabel="Position Specifications"
        eyebrow="Application Gateway"
        title={`Apply: ${career.title}`}
        description="Please provide your secure resource indices and full capability telemetry arrays down below."
        badges={[career.location || "Remote"]}
        stats={[{ label: "Classification", value: career.type?.replace(/_/g, " ") || "Full Time" }]}
        videoSrc="https://res.cloudinary.com/a2icoders/video/upload/q_auto/banners/careers-loop.mp4"
        imageSrc="https://res.cloudinary.com/a2icoders/image/upload/f_auto,q_auto/banners/career-matrix.jpg"
        imageAlt="Secure entry portal frame descriptor"
        imagePosition="center"
      />

      {/* 🛠️ কাস্টম ফর্ম র‍্যাপ সেকশন */}
      <section className="container-custom px-4 sm:px-6 py-16 max-w-4xl mx-auto">
        <ScrollReveal
          className="border border-border/80 bg-card/40 rounded-none sm:rounded-lg p-8 sm:p-12 relative overflow-hidden shadow-2xs transition-colors hover:bg-card"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="relative z-10">
            {/* 🔧 আইসোলেটেড ক্লায়েন্ট ফর্মটি এখানে কল করা হলো */}
            <ApplicationForm careerId={career.id} />
          </div>
        </ScrollReveal>
      </section>
    </article>
  );
}