"use client";

import Image from "next/image";
import { Building2 } from "lucide-react";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { PreviewSectionHeader } from "@/shared/components";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import { usePublishedClients } from "../hooks/useClient";

interface ClientPreviewSectionProps {
  limit?: number;
}

export function ClientPreviewSection({ limit = 14 }: ClientPreviewSectionProps) {
  const { data, isLoading } = usePublishedClients({ limit });

  // ১. সর্টিং এবং লিমিট করার লজিক একসাথে একটিমাত্র useMemo-তে আনা হলো
  const visibleClients = useMemo(() => {
    const rawData = data?.data || (Array.isArray(data) ? data : []);
    return [...rawData]
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .slice(0, limit);
  }, [data, limit]);

  // ২. জটিল calc ম্যাথ বাদ দিয়ে CSS Grid-এর জন্য ক্লিন কঙ্কাল (Skeleton) লেআউট
  if (isLoading) {
    return (
      <section className="bg-background relative isolate w-full overflow-hidden py-12 sm:py-16 lg:py-20 3xl:py-24">
        <div className="container-custom">
          <Skeleton className="mb-4 h-4 w-24 rounded" />
          <Skeleton className="mb-2 h-10 w-72 rounded" />
          <Skeleton className="mb-8 h-5 w-96 rounded" />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 3xl:grid-cols-9 4xl:grid-cols-11 5xl:grid-cols-14">
            {Array.from({ length: limit }).map((_, i) => (
              <Card key={i} className="border-border bg-card/50 flex min-h-[118px] flex-col items-center justify-center gap-3 border p-3">
                <Skeleton className="h-12 w-12 rounded-md" />
                <Skeleton className="h-3 w-16" />
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!visibleClients.length) return null;

  return (
    <section className="bg-background relative isolate w-full overflow-hidden py-12 sm:py-16 lg:py-20 3xl:py-24">
      <div className="bg-primary/10 pointer-events-none absolute top-0 left-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]" />
      <div className="bg-primary/5 pointer-events-none absolute right-0 bottom-0 h-80 w-80 translate-x-1/3 translate-y-1/3 rounded-full blur-[130px]" />

      <div className="container-custom relative">
        <ScrollReveal className="mb-10">
          <PreviewSectionHeader
            eyebrow="Client roster"
            title="Trusted by ambitious teams and growing businesses"
            description="A selection of organizations we are proud to support through meaningful digital work."
            href="/clients"
            ctaLabel="View all clients"
          />
        </ScrollReveal>

        {/* ৩. ফ্লেক্সের বিদঘুটে ক্যালকুলেশন বাদ দিয়ে খাঁটি ও ক্লিন টেইলউইন্ড CSS Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 3xl:grid-cols-9 4xl:grid-cols-11 5xl:grid-cols-14">
          {visibleClients.map((client, index) => (
            <ScrollReveal key={client.id} delay={(index % 7) * 40} className="h-full w-full">
              <Card className="group border-border bg-card hover:border-primary/40 hover:bg-primary-subtle flex min-h-[118px] cursor-pointer flex-col items-center justify-center gap-3 border p-3 text-center transition-all duration-300 ease-out hover:-translate-y-1">
                <Link href={`/clients/${client.id}`} className="flex flex-col items-center gap-3 w-full">
                  <span className="sr-only">{client.title}</span>
                  <div className="relative h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-105">
                    {client.logo ? (
                      <Image
                        src={client.logo}
                        alt={`${client.title} logo`}
                        fill
                        sizes="48px"
                        unoptimized
                        className="object-contain"
                      />
                    ) : (
                      <span className="text-muted-foreground flex h-full w-full items-center justify-center">
                        <Building2 className="h-7 w-7" />
                      </span>
                    )}
                  </div>

                  <p className="text-foreground group-hover:text-primary line-clamp-2 text-xs leading-snug font-semibold transition-colors duration-300 sm:text-sm">
                    {client.title}
                  </p>
                </Link>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}