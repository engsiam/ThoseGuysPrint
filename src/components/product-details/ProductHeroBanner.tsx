import badgeAsi from "@/assets/badge-asi.png";
import badgeDistributor from "@/assets/badge-distributor.png";
import badgeSage from "@/assets/badge-sage.png";
import clientAccolades from "@/assets/client-accolades.png";
import clientCgs from "@/assets/client-cgs.png";
import clientMad from "@/assets/client-mad.png";
import { motion } from "framer-motion";
import TrustedClients from "../TrustedClients";
import { MotionLink } from "@/lib/MotionLink";

interface ProductHeroBannerProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const ProductHeroBanner = ({
  backgroundImage,
  title,
  subtitle,
  ctaLabel = "Get Your Quote",
  ctaHref = "#overview",
}: ProductHeroBannerProps) => {
  const trustLogos = [
    clientCgs,
    clientMad,
    clientAccolades,
    badgeAsi,
    badgeSage,
    badgeDistributor,
  ];

  return (
    <section className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/60" />

      <div className="relative mx-auto flex min-h-[260px] max-w-6xl flex-col items-center justify-center px-4 py-14 text-center sm:min-h-[300px] sm:px-6 sm:py-16 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl font-display text-4xl font-semibold leading-[0.95] text-white sm:text-5xl md:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.5 }}
          className="mt-4 max-w-2xl text-sm text-white/80 sm:text-base"
        >
          {subtitle}
        </motion.p>
        <MotionLink
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.5 }}
          to={ctaHref}
          className="mt-5 inline-flex rounded-full bg-primary px-8 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {ctaLabel}
        </MotionLink>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.5 }}
          className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          {/* <div className="hidden h-9 w-px bg-white/25 sm:block" /> */}
          <TrustedClients />
        </motion.div>
      </div>
    </section>
  );
};

export default ProductHeroBanner;
