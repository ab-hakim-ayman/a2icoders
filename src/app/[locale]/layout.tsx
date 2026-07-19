import "./../globals.css";
import { Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { locales } from "@/shared/i18n";
import { Providers } from "./../providers";
import { cn } from "@/lib/utils";
import { CustomIntlProvider } from "@/shared/components";
import { getMessages, setRequestLocale } from "next-intl/server";
import Script from "next/script";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages({ locale });

  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={direction}
      suppressHydrationWarning
      className={cn(
        manrope.variable,
        "selection:bg-primary/10 selection:text-primary scroll-smooth"
      )}
    >
      <body
        suppressHydrationWarning
        className="bg-background text-foreground min-h-screen font-sans antialiased"
      >
        <Script
          id="theme-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              try {
              var theme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
              document.documentElement.classList.toggle('dark', theme === 'dark');
              document.documentElement.setAttribute('data-theme', theme);
              document.documentElement.style.colorScheme = theme;
              } catch (e) {}
            `,
          }}
        />

        <CustomIntlProvider locale={locale} messages={messages} timeZone="Asia/Dhaka">
          <Providers>{children}</Providers>
        </CustomIntlProvider>
      </body>
    </html>
  );
}
