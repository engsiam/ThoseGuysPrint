import AboutSection from "@/components/AboutSection";
import CommonLayout from "@/components/CommonLayout";
import HeroSection from "@/components/HeroSection";
import ProductsSection from "@/components/ProductsSection";
import QuoteSection from "@/components/QuoteSection";
import RecentProjectsSection from "@/components/RecentProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import SustainabilitySection from "@/components/SustainabilitySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhyUsSection from "@/components/WhyUsSection";

const Index = () => {
  return (
    <CommonLayout>
      <HeroSection />
      <ProductsSection />
      <ServicesSection />
      <WhyUsSection />
      <RecentProjectsSection />
      <AboutSection />
      <SustainabilitySection />
      <TestimonialsSection />
      <QuoteSection />
    </CommonLayout>
  );
};

export default Index;
