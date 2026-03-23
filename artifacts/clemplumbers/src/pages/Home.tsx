import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustSection } from "@/components/home/TrustSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ServiceAreaSection } from "@/components/home/ServiceAreaSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-1">
        <HeroSection />
        <TrustSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <AboutSection />
        <ServiceAreaSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
