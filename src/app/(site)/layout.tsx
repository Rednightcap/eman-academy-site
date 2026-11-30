import Footer from "@/components/footer";
import Header from "@/components/header";
import MobileBar from "@/components/mobile-bar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileBar />
    </div>
  );
}
