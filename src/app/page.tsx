import { VideoJsonLd } from "@/components/JsonLd";
import { AboutSection } from "@/components/sections/AboutSection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Hero } from "@/components/sections/Hero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { VideosSection } from "@/components/sections/VideosSection";

export default function HomePage() {
  return (
    <>
      <VideoJsonLd />
      <Hero />
      <ServicesSection />
      <AboutSection />
      <ClientsSection />
      <ProcessSection />
      <VideosSection />
      <ContactSection />
    </>
  );
}
