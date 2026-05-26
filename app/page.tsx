import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import HowToOrderSection from "@/components/sections/HowToOrderSection";
import PricingSection from "@/components/sections/PricingSection";
import FeatureSection from "@/components/sections/FeatureSection";
import AreaSection from "@/components/sections/AreaSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import MapsSection from "@/components/sections/MapsSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";
import Footer from "@/components/sections/Footer";
import WhatsAppButton from "@/components/sections/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <HowToOrderSection />
        <PricingSection />
        <FeatureSection />
        <AreaSection />
        <GallerySection />
        <TestimonialSection />
        <MapsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
