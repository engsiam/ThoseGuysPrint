import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductsSection from "@/components/ProductsSection";
import ServicesSection from "@/components/ServicesSection";
import WhyUsSection from "@/components/WhyUsSection";
import RecentProjectsSection from "@/components/RecentProjectsSection";
import AboutSection from "@/components/AboutSection";
import SustainabilitySection from "@/components/SustainabilitySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import QuoteSection from "@/components/QuoteSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <ServicesSection />
      <WhyUsSection />
      <RecentProjectsSection />
      <AboutSection />
      <SustainabilitySection />
      <TestimonialsSection />
      <QuoteSection />
      <Footer />
    </div>
  );
};

export default Index;
