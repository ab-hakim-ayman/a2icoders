"use client";

import * as React from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { usePathname, useRouter } from "@/shared/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { routing } from "@/shared/i18n/routing";
import type { Locale } from "@/shared/i18n/config";
import { cn } from "@/lib/utils";

import { Menu } from "@base-ui/react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";

const languageMeta: Record<Locale, { short: string; label: string; hint: string }> = {
  en: { short: "EN", label: "English", hint: "Global" },
  bn: { short: "BN", label: "Bangla", hint: "বাংলা" },
};

export default function LanguageSwitcher({
  side = "bottom",
}: {
  side?: "top" | "bottom" | "left" | "right";
}) {
  const currentLocale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = React.useState(false);

  const currentLanguage = React.useMemo(
    () => languageMeta[currentLocale] ?? languageMeta.en,
    [currentLocale]
  );

  const switchLanguage = (newLocale: Locale) => {
    if (newLocale === currentLocale) return;

    const query = searchParams?.toString();
    const fullPath = pathname + (query ? "?" + query : "");
    router.replace(fullPath, { locale: newLocale });
  };

  return (
    // 🔮 Base UI Menu Root Matrix
    <Menu.Root open={isOpen} onOpenChange={setIsOpen}>
      {/* 🚀 TRIGGER NODE: Base UI automatically clones styles cleanly */}
      <Menu.Trigger
        type="button"
        aria-label="Select language"
        className={cn(
          "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border bg-transparent px-2.5 py-2 text-left transition-all duration-200 outline-none select-none",
          "border-border bg-card text-foreground shadow-xs",
          "hover:border-primary/20 hover:bg-muted/60 hover:-translate-y-0.5",
          isOpen && "border-primary/30 ring-primary/10 bg-muted/60 ring-4"
        )}
      >
        <span className="bg-background border-border/40 text-primary shadow-3xs inline-flex h-7 w-7 items-center justify-center rounded-full border">
          <Languages className="h-3.5 w-3.5 stroke-[2]" />
        </span>
        <span className="flex items-center gap-1.5">
          <span className="bg-primary text-primary-foreground rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] uppercase">
            {currentLanguage.short}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "text-muted-foreground h-3.5 w-3.5 shrink-0 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </Menu.Trigger>

      {}
      <Menu.Portal>
        {}
        <Menu.Positioner side={side} align="end" sideOffset={8} className="z-max">
          <Menu.Popup className="border-border bg-popover animate-in fade-in slide-in-from-top-2 z-max w-56 overflow-hidden rounded-xl border p-1.5 shadow-md duration-200 focus-visible:outline-none">
            {}
            <div className="text-muted-foreground/80 px-2.5 pt-1.5 pb-2 text-[10px] font-bold tracking-[0.25em] uppercase select-none">
              <I18n>Language</I18n>
            </div>

            <div className="grid gap-0.5">
              {routing.locales.map((locale) => {
                const option = languageMeta[locale as Locale];
                const isActive = locale === currentLocale;

                return (
                  <Menu.Item
                    key={locale}
                    onClick={() => switchLanguage(locale as Locale)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2.5 text-left transition-colors outline-none select-none",
                      isActive
                        ? "bg-muted text-foreground font-medium"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground focus:bg-muted/60 focus:text-foreground"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {}
                      <span
                        className={cn(
                          "inline-flex h-7 min-w-7 items-center justify-center rounded-full border px-1.5 text-[10px] font-bold tracking-wider uppercase",
                          isActive
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background text-muted-foreground border-border/60"
                        )}
                      >
                        {option.short}
                      </span>

                      {}
                      <div className="flex flex-col gap-0.5">
                        <span className="text-foreground text-xs font-bold tracking-wide">
                          {option.label}
                        </span>
                        <span className="text-muted-foreground/80 text-[10px] font-medium">
                          {option.hint}
                        </span>
                      </div>
                    </div>

                    {}
                    {isActive && <Check className="text-primary mr-1 h-3.5 w-3.5 stroke-[2.5]" />}
                  </Menu.Item>
                );
              })}
            </div>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
