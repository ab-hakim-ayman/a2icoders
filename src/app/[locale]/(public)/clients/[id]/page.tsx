import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { clientService } from "@/features/client/services/client.service";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { Globe, ArrowUpRight, Building2 } from "lucide-react";
import I18n from "@/shared/components/I18n";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getClient(id: string) {
  const client = await clientService.getById(id);
  if (client.status !== "PUBLISHED") notFound();
  return client;
}

// 🌐 ১. সার্ভার সাইড ডাইনামিক এসইও ইঞ্জিন
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const client = await getClient(id);
    return { 
      title: `${client.title} | Global Case Partnership`, 
      description: `${client.title} enterprise client profile, technology integrations, and digital ecosystem delivery by A2ICoders.` 
    };
  } catch {
    return { title: "Corporate Partner Node" };
  }
}

export default async function PublicClientDetailPage({ params }: PageProps) {
  const { id } = await params;
  const client = await getClient(id).catch(() => notFound());
  
  const website = client.website?.startsWith("http")
    ? client.website
    : client.website
      ? `https://${client.website}`
      : null;

  // ব্যাকগ্রাউন্ড ট্র্যাকিংয়ের জন্য ইমেজ সোর্স সিলেকশন
  const bannerImage = client.heroImage || "https://res.cloudinary.com/a2icoders/image/upload/f_auto,q_auto/banners/clients-global.jpg";

  return (
    <article className="bg-background text-foreground min-h-screen w-full pb-24">
      
      {/* 🚀 Feature Details Banner — ১০০% সম্পূর্ণ ১২টি প্রপস কনফিগারেশন */}
      <FeatureDetailsBanner
        // ১. variant
        variant="gradient-glow"
        
        // ২. backHref
        backHref="/clients"
        
        // ৩. backLabel
        backLabel="Global Partners"
        
        // ৪. eyebrow
        eyebrow="Corporate Alliance"
        
        // ৫. title
        title={client.title}
        
        // 💥 ৬. description (ডাটাবেসে summary/description ফিল্ড থাকলে সেটা পাস করবেন)
        description={client.shortDesc || "Strategic enterprise integration powered by A2ICoders production infrastructure."}
        
        // ৭. badges
        badges={[client.title || "Enterprise Sector"]}
        
        // 📊 ৮. stats (ডান পাশের ইন্টেলিজেন্ট মেট্রিক্স গ্রিড)
        stats={[
          { 
            label: "Partnership Status", 
            value: "Verified" 
          },
          { 
            label: "Node Tier", 
            value: "Enterprise" 
          }
        ]}
        
        // ৯. videoSrc (ঐচ্ছিক নেটওয়ার্ক লুপ ভিডিও)
        videoSrc="https://res.cloudinary.com/a2icoders/video/upload/q_auto/banners/partners-network.mp4"
        
        // ১০. imageSrc (ফলব্যাক ক্লাউডিনারি ইমেজ)
        imageSrc={bannerImage}
        
        // ১১. imageAlt
        imageAlt={`${client.title} alliance profile configuration telemetry`}
        
        // ১২. imagePosition
        imagePosition="center"
      >
        {/* 🔧 চাইল্ড হিসেবে CTA একশন বাটন ইন্টিগ্রেশন */}
        {website && (
          <div className="mt-4">
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-xs transition-all"
            >
              <Globe className="h-3.5 w-3.5" />
              <I18n>Launch Active Domain</I18n>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </FeatureDetailsBanner>

      {/* 🛠️ Main Content Section */}
      <section className="container-custom py-16 sm:py-20 px-4 sm:px-6 max-w-4xl mx-auto">
        {/* 🔧 Rule 5 & 3: Mobile Edge bleed fixed with rounded-none sm:rounded-lg configuration */}
        <div className="border border-border/80 bg-card/40 rounded-none sm:rounded-lg p-8 md:p-12 text-center relative overflow-hidden shadow-2xs transition-colors hover:bg-card">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 select-none pointer-events-none"></div>
          
          <div className="relative z-10 space-y-4 max-w-xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-primary mx-auto">
              <Building2 className="h-4 w-4" />
              <span className="text-[10px] font-black tracking-widest uppercase select-none"><I18n>Integration Protocol</I18n></span>
            </div>
            
            <p className="text-muted-foreground text-sm leading-relaxed font-medium">
              {String(client.contentJson || "") || "This node represents an active deployment footprint managed under encrypted service level agreements. Code configurations, database migrations, and telemetry indices are architecture-locked."}
            </p>
          </div>
        </div>
      </section>

    </article>
  );
}