import clientAccolades from "@/assets/client-accolades.png";
import clientMad from "@/assets/client-mad.png";
import CommonLayout from "@/components/CommonLayout";
import ProductHeroBanner from "@/components/product-details/ProductHeroBanner";
import ProductOverviewSection from "@/components/product-details/ProductOverviewSection";
import { catalogProducts, findCatalogProduct } from "@/data/catalogProducts";
import { MotionLink } from "@/lib/MotionLink";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useRef } from "react"; // Added useEffect
import { useParams } from "react-router-dom";
import NotFound from "./NotFound";

type StyleCard = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  materialCount: number;
  sizingCount: number;
};

const styleNames = [
  "Memory Bomber",
  "Nylon Bomber",
  "Puffer Jacket",
  "Softshell Bomber",
  "F1 bomber Jackets",
  "Fieldpro",
  "Sublimated Bomber",
  "Vintage Throwback",
];

const styleDescriptions = [
  "Gloss finish bomber ideal for team travel and events.",
  "Athletic two‑button neckline for comfort and mobility.",
  "Old‑school silhouette with modern materials.",
  "Contrast sleeves for unrestricted throwing motion",
  "Cool and lightweight option for hot‑weather games.",
  "Specifically designed for women with tailored fit and v-neck styling for comfort and performance.",
  "A sleek performance bomber featuring bold sublimated graphics and a modern athletic fit.",
  "Two-tone design with contrast piping and trim details for a classic athletic look.",
];

const processSteps = [
  {
    step: "1",
    title: "Request Quote",
    desc: "Fill out your design form and share your order details.",
  },
  {
    step: "2",
    title: "Design Approval",
    desc: "Review and approve your custom mockup",
  },
  {
    step: "3",
    title: "Production",
    desc: "We create your apparel with precision and care",
  },
  {
    step: "4",
    title: "Delivery",
    desc: "Receive your custom apparel ready to wear.",
  },
];

const testimonials = [
  {
    name: "Jamye Copelin",
    company: "Accolades Inc",
    text: "David has been excellent to work with. Patient, knowledgeable and great communication. 10 out of 10 - would recommend.",
    logo: clientAccolades,
  },
  {
    name: "Donna Beck",
    company: "Mad Promo LLC",
    text: "Super easy process. Customer added 8 additional shirts at the last minute and Those Guys Print was able to get them done and sent out by the deadline.",
    logo: clientMad,
  },
  {
    name: "Ethan Dowie",
    company: "Indigo Promotions",
    text: "David was amazing and made this project go so smoothly. He made 48pc of 2 different basketball uniforms for me in under 3 weeks. The whole process was great from start to finish... Those Guys should be your first call!",
    logo: clientAccolades,
  },
];

const ProductDetails = () => {
  const { productSlug } = useParams();
  const product = findCatalogProduct(productSlug);

  // --- Carousel Logic ---
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current && carouselRef.current.firstElementChild) {
      // Dynamically calculate the width of one card + the gap (16px)
      const scrollAmount =
        carouselRef.current.firstElementChild.clientWidth + 16;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // --- Autoplay Logic ---
  useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current && carouselRef.current.firstElementChild) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        const scrollAmount =
          carouselRef.current.firstElementChild.clientWidth + 16;

        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          carouselRef.current.scrollBy({
            left: scrollAmount,
            behavior: "smooth",
          });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (!product) {
    return <NotFound />;
  }

  const currentIndex = catalogProducts.findIndex(
    (item) => item.slug === product.slug,
  );

  const rotatedProducts = [
    ...catalogProducts.slice(currentIndex),
    ...catalogProducts.slice(0, currentIndex),
  ];

  const styleSources = [
    product,
    ...rotatedProducts.filter((item) => item.slug !== product.slug).slice(0, 7),
  ];

  const stylesAndVariants =
    product.variants && product.variants.length > 0
      ? product.variants
      : styleSources.map((item, index) => ({
          title: styleNames[index] ?? item.cardLabel,
          image: item.image,
          description:
            styleDescriptions[index] ??
            "Built for dependable custom production.",
          tags: [
            "Performance",
            "Adult & Youth",
            `${item.materials.length} Fabrics`,
          ],
        }));

  // Expanded recent orders to have enough items to scroll through
  const recentOrders =
    product.recentOrders && product.recentOrders.length > 0
      ? product.recentOrders.map((img, idx) => ({ id: idx, image: img }))
      : catalogProducts
          .filter((item) => item.slug !== product.slug)
          .map((item) => ({ id: item.slug, image: item.image }));

  return (
    <CommonLayout>
      <div className="bg-[#f4f5f6] text-[#0f172a]">
        <ProductHeroBanner
          backgroundImage={product.heroImage}
          title={product.heroTitle}
          subtitle={product.heroSubtitle}
          ctaHref="/contact"
        />

        <ProductOverviewSection product={product} />

        {/* --- Available Styles & Variants --- */}
        <section className="bg-[#edf8ea] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true, amount: 0.2 }}
              className="text-center"
            >
              <h2 className="font-display text-4xl font-semibold text-[#111827] sm:text-5xl md:text-6xl">
                Available Styles & Variants
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                Choose from our wide selection of professional-grade product
                styles to match your team&apos;s unique identity.
              </p>
            </motion.div>

            <div className="mx-auto mt-10 grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stylesAndVariants.map((item, index) => {
                const tags = item.tags || [
                  "Performance",
                  "Adult & Youth",
                  "Custom Colors",
                ];

                return (
                  <motion.div
                    key={`${index}-${item.title}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="h-full"
                  >
                    <div className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#e5e7eb] bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/80 px-4 py-3 backdrop-blur-[2px]">
                          <h3 className="font-display text-base font-bold text-white tracking-wide uppercase leading-tight">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <div className="mb-4 grid grid-cols-3 gap-2 border-b border-gray-100 pb-4">
                          {tags.slice(0, 3).map((tag, i) => (
                            <span
                              key={i}
                              className="flex items-center justify-center rounded border border-gray-100 bg-gray-50 px-1 py-2 text-center text-[9px] font-bold leading-tight text-gray-600 uppercase tracking-tight"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <p className="text-xs leading-relaxed text-[#6b7280]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- Recent Team Orders Carousel --- */}
        <section className="bg-[#fff3e4] py-12 sm:py-14 md:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true, amount: 0.2 }}
              className="text-center"
            >
              <h2 className="font-display text-3xl font-bold text-[#111827] sm:text-4xl md:text-5xl">
                Recent Team Orders
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563] sm:text-base">
                Check out some of our recent custom projects created for winning
                teams across the country.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative mt-8"
            >
              <div className="flex flex-col items-center sm:flex-row sm:justify-center gap-4 sm:gap-6">
                {/* Desktop Prev Button */}
                <button
                  type="button"
                  onClick={() => scrollCarousel("left")}
                  className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#cad1d8] bg-white text-[#475569] hover:bg-gray-50 hover:text-black transition-colors"
                  aria-label="Previous orders"
                >
                  <ChevronLeft size={20} />
                </button>

                {/* Carousel Container */}
                <div className="relative w-full max-w-7xl overflow-hidden">
                  <div
                    ref={carouselRef}
                    className="flex w-full max-w-7xl gap-4 overflow-x-auto snap-x snap-mandatory pb-4 pt-2 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
                  >
                    {recentOrders.map((item) => (
                      <div
                        key={item.id}
                        // UPDATED CLASSES:
                        // Mobile: 1 card (approx 80%), Tablet: 3 cards, Desktop (lg): Exactly 5 cards
                        className="group shrink-0 snap-center overflow-hidden rounded-lg border border-[#d6dbe1] bg-white p-2 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md w-[80%] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-12.8px)]"
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-gray-100">
                          <img
                            src={item.image}
                            alt="Recent Order"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Desktop Next Button */}
                <button
                  type="button"
                  onClick={() => scrollCarousel("right")}
                  className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#cad1d8] bg-white text-[#475569] hover:bg-gray-50 hover:text-black transition-colors"
                  aria-label="Next orders"
                >
                  <ChevronRight size={20} />
                </button>

                {/* Mobile Controls */}
                <div className="flex gap-4 sm:hidden mt-2">
                  <button
                    onClick={() => scrollCarousel("left")}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cad1d8] bg-white text-[#475569] hover:bg-gray-50"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={() => scrollCarousel("right")}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cad1d8] bg-white text-[#475569] hover:bg-gray-50"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- Call to Action --- */}
        <section className="bg-[#133a73] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true, amount: 0.2 }}
              className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl"
            >
              Ready to create your custom apparel?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              viewport={{ once: true, amount: 0.2 }}
              className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/90"
            >
              Get started with a mockup today and
              <br className="hidden sm:block" /> see how your design will look
              before production.
            </motion.p>

            <MotionLink
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              viewport={{ once: true, amount: 0.2 }}
              to="/contact"
              className="mt-7 inline-flex rounded-full bg-[#009945] px-8 py-3 text-base font-semibold text-white hover:bg-[#007a37] transition-colors shadow-lg"
            >
              Get started with a mockup today
            </MotionLink>

            <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 relative">
              {processSteps.map((item, index) => (
                <motion.article
                  key={item.step}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="relative flex flex-col items-center text-center"
                >
                  {index < processSteps.length - 1 && (
                    <div
                      className="hidden lg:block absolute top-[28px] left-1/2 w-[calc(100%+2rem)] h-[1px] bg-white -translate-y-1/2 -z-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-white font-display text-2xl font-bold text-[#133a73] shadow-md">
                    {item.step}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80 max-w-[220px]">
                    {item.desc}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* --- Testimonials --- */}
        <section className="bg-[#ecf7e9] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true, amount: 0.2 }}
              className="text-center mb-8"
            >
              <h2 className="font-display text-4xl font-semibold text-[#111827] sm:text-5xl md:text-6xl">
                What Our Customers Say
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                Don&apos;t just take our word for it - hear from teams who have
                experienced top-quality service.
              </p>
            </motion.div>

            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
              {testimonials.map((item, index) => (
                <motion.article
                  key={item.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="flex flex-col justify-between rounded-xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow h-full"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-6">
                      <div className="flex text-[#facc15]">
                        {[...Array(5)].map((_, starIndex) => (
                          <Star
                            key={starIndex}
                            size={18}
                            fill="currentColor"
                            className="stroke-none"
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-gray-500">
                        5.0 rating
                      </span>
                    </div>
                    <p className="text-[#374151] leading-relaxed text-[15px] italic mb-8">
                      "{item.text}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="h-12 w-12 overflow-hidden rounded-full border border-gray-100 flex-shrink-0">
                      <img
                        src={item.logo}
                        alt={item.company}
                        className="h-full w-full object-contain p-1"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111827] text-base">
                        {item.name}
                      </h4>
                      <p className="text-sm text-[#6b7280]">{item.company}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </CommonLayout>
  );
};

export default ProductDetails;
