import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorks from "@/components/landing/HowItWorks";
import Audiences from "@/components/landing/Audiences";
import { TrustSection } from "@/components/landing/TrustSection";
import { StatsSection } from "@/components/landing/StatsSection";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-full bg-white text-gray-900">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <Audiences />
      <TrustSection />
      <StatsSection />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Footer />
    </div>
  );
}
