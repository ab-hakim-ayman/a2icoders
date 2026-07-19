import { Header } from "@/shared/components/Header";
import { Footer } from "@/shared/components/Footer";
import { FloatingScrollButton } from "@/shared/components";
interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default function MarketingLayout({
  children,
}: {
  children: MarketingLayoutProps["children"];
}) {
  return (
    <div className="bg-background text-foreground relative flex min-h-screen flex-col font-sans antialiased">
      <Header variant="glassmorphic" />

      <main className="w-full flex-1 pt-16">{children}</main>

      <Footer variant="glassmorphic" />
      <FloatingScrollButton variant="glassmorphic" />
    </div>
  );
}
