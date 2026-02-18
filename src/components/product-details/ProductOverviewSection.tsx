import type { CatalogProduct } from "@/data/catalogProducts";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface ProductOverviewSectionProps {
  product: CatalogProduct;
}

const ProductOverviewSection = ({ product }: ProductOverviewSectionProps) => {
  return (
    <section id="overview" className="bg-[#fff6e9] py-12 sm:py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[20px] border border-[#ecdcc7] bg-[#fff6e9] p-5 sm:p-7 lg:p-8"
        >
          <div className="grid items-center gap-7 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <h2 className="font-display text-4xl font-semibold leading-[0.95] text-[#111827] sm:text-5xl md:text-6xl">
                {product.name}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#374151] sm:text-[15px]">
                {product.intro}
              </p>

              <div className="mt-7 grid gap-7 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-3xl font-semibold text-[#0f172a]">
                    Premium Materials
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {product.materials.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#374151] sm:text-[15px]">
                        <Check size={15} className="mt-0.5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-3xl font-semibold text-[#0f172a]">
                    Sizing Options
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {product.sizing.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#374151] sm:text-[15px]">
                        <Check size={15} className="mt-0.5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white">
              <img
                src={product.detailImage}
                alt={product.cardLabel}
                className="h-full min-h-[330px] w-full object-cover sm:min-h-[380px]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductOverviewSection;
