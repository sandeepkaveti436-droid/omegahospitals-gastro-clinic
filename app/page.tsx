import StickySidebar from "@/src/components/StickySidebar";
import HeroSection from "@/src/components/HeroSection";
import StackSection from "@/src/components/StatsSection";
import Services from "@/src/components/Services";
import PrecisionAdvantage from "@/src/components/PrecisionAdvantage";
import SurgicalTeam from "@/src/components/SurgicalTeam";
import ContactSection from "@/src/components/ContactSection";
import FAQSection from "@/src/components/FAQSection";
import Footer from "@/src/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <StickySidebar />
      <HeroSection />
      <StackSection />
      <Services />
      <PrecisionAdvantage />
      <SurgicalTeam />
      <ContactSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
