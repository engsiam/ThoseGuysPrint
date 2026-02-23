import badgeAsi from "@/assets/badge-asi.png";
import badgeDistributor from "@/assets/badge-distributor.png";
import badgeSage from "@/assets/badge-sage.png";
import baseballImage from "@/assets/Baseball-ETA-02.webp";
import basketballImage from "@/assets/Basket-Ball-ETA.webp";
import bomberImage from "@/assets/Sant-Bomber-Jacket-ETA.webp";
import clientAccolades from "@/assets/client-accolades.png";
import clientCgs from "@/assets/client-cgs.png";
import clientMad from "@/assets/client-mad.png";
import softballImage from "@/assets/Softball-ETA-1.webp";
import leggingsImage from "@/assets/Leggings-ETA.webp";
import duffleImage from "@/assets/Bag-ETA.webp";
import hockeyImage from "@/assets/Hockey-ETA-1.webp";
import lettermanImage from "@/assets/Letterman-Jacket-ETA.webp";
import soccerImage from "@/assets/Soccer-ETA.webp";
import heroBg from "@/assets/Hero-Image-5-1-scaled-e1771215329721.webp";
import hoodieImage from "@/assets/Hoodie-ETA.webp";
import lacrosseImage from "@/assets/Lacrosse-ETA.webp";
import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";
import { Clock3, Heart, Star } from "lucide-react";
import logoImage from "@/assets/ETA-Logo-15-1.png";
import TrustedClients from "@/components/TrustedClients";
import { MotionLink } from "@/lib/MotionLink";

// WrapperSection Component
interface WrapperSectionProps {
  children: React.ReactNode;
  bgColor?: string;
  py?: string;
}

const WrapperSection = ({
  children,
  bgColor = "bg-[#f3f4f6]",
  py = "py-20 sm:py-28 md:py-36",
}: WrapperSectionProps) => {
  return (
    <section className={`w-full ${bgColor} ${py}`}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};

type CategoryCard = {
  title: string;
  subtitle: string;
  image: string;
};

const categories: CategoryCard[] = [
  {
    title: "BASEBALL",
    subtitle: "Professional jerseys, uniforms & equipment",
    image: baseballImage,
  },
  {
    title: "BASKETBALL",
    subtitle: "Custom jerseys, shorts & team gear",
    image: basketballImage,
  },
  {
    title: "HOCKEY",
    subtitle: "Professional jerseys & team equipment",
    image: hockeyImage,
  },
  {
    title: "SOFTBALL",
    subtitle: "Team uniforms & custom jerseys",
    image: softballImage,
  },
  {
    title: "SOCCER",
    subtitle: "Professional jerseys & team kits",
    image: soccerImage,
  },
  {
    title: "LACROSSE",
    subtitle: "Custom jerseys & team uniforms",
    image: lacrosseImage,
  },
  {
    title: "LETTERMAN JACKETS",
    subtitle: "Classic varsity jackets & patches",
    image: lettermanImage,
  },
  {
    title: "HOODIES",
    subtitle: "Premium branded sweatshirts",
    image: hoodieImage,
  },
  {
    title: "SATIN BOMBER JACKETS",
    subtitle: "Luxury embroidered bombers",
    image: bomberImage,
  },
  {
    title: "LEGGINGS",
    subtitle: "Athletic wear & activewear",
    image: leggingsImage,
  },
  {
    title: "DUFFLE BAGS",
    subtitle: "Custom bags & accessories",
    image: duffleImage,
  },
];

const guaranteeCards = [
  {
    title: "Quality Promise",
    description:
      "Every print meets our rigorous quality standards or we'll reprint it free of charge.",
    icon: Star,
    iconColor: "text-[#f59e0b]",
  },
  {
    title: "Free Return Shipping",
    description: "We provide prepaid return labels for your convenience.",
    icon: Clock3,
    iconColor: "text-[#2563eb]",
  },
  {
    title: "100% Satisfaction",
    description:
      "Not happy with your print? We'll make it right or provide a complete refund.",
    icon: Heart,
    iconColor: "text-[#ef4444]",
  },
];

const ETA = () => {
  return (
    <CommonLayout>
      <div className="bg-[#f3f4f6] text-[#0f172a]">
        {/* Hero Section */}
        <section className="relative isolate w-full overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/60" />

          <div className="relative mx-auto flex min-h-[500px] max-w-[1200px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6 sm:py-32 lg:px-8 lg:py-40">
            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-display text-7xl font-bold leading-[0.9] text-white sm:text-8xl md:text-9xl lg:text-[140px] flex items-center justify-center"
            >
              <img src={logoImage} alt="Logo" className="text-center h-auto w-1/2" />
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
              className="mt-6 max-w-2xl text-base font-light text-white/80 sm:text-lg"
            >
              Built for teams that demand consistency, performance, and
              reliability.
            </motion.p>

            {/* CTA Button */}
            <MotionLink
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
              to="/contact"
              className="mt-8 inline-flex rounded-full bg-emerald-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-emerald-600 hover:shadow-xl active:scale-95"
            >
              Start Your Custom Order
            </MotionLink>

            {/* Trust Section */}
            <TrustedClients />
          </div>
        </section>

        {/* Categories Section */}
        <WrapperSection id="categories" bgColor="bg-[#f3f4f6]">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-10 lg:grid-cols-3 lg:gap-12">
            {categories.map((category, index) => (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                viewport={{ once: true, amount: 0.3 }}
                className="group flex flex-col items-center text-center"
              >
                {/* Image Container */}
                <div className="relative w-full overflow-hidden rounded-lg border border-[#e5e7eb] bg-white shadow-sm transition-all duration-300 group-hover:shadow-md">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-64 lg:h-72"
                  />
                </div>

                {/* Text Content */}
                <h3 className="mt-6 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
                  {category.title}
                </h3>
                <p className="mt-2 text-xs font-light text-[#6b7280] sm:text-sm">
                  {category.subtitle}
                </p>
              </motion.article>
            ))}
          </div>
        </WrapperSection>

        {/* Guarantee Section */}
        <WrapperSection bgColor="bg-[#f7f7f8]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {guaranteeCards.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.3 }}
                className="group relative flex flex-col items-center rounded-2xl border border-[#e5e7eb] bg-white px-8 py-12 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:border-[#d1d5db]"
              >
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gray-50 to-gray-100">
                  <item.icon
                    size={28}
                    className={`${item.iconColor} transition-transform duration-300 group-hover:scale-110`}
                  />
                </div>

                {/* Title */}
                <h3 className="mt-6 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm leading-relaxed text-[#6b7280]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </WrapperSection>
      </div>
    </CommonLayout>
  );
};

export default ETA;
