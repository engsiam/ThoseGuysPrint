import { motion } from "framer-motion";
import { Award, CheckCircle, Leaf, Send } from "lucide-react";

const QuoteSection = () => {
  return (
    <section id="quote" className="section-padding mx-auto max-w-7xl">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Left Side: Information */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Get Your Custom Quote
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Transform ideas into reality with our premium custom apparel
            services. Get a detailed quote within minutes.
          </p>

          <div className="mt-8 space-y-4">
            {[
              { icon: Award, label: "Industry leaders since 2016" },
              {
                icon: CheckCircle,
                label: "Free consultation and design support",
              },
              { icon: Send, label: "Rush delivery available" },
              { icon: Leaf, label: "100% satisfaction guaranteed" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex gap-4">
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Free Shipping Over 25 pcs
            </span>
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Premium Quality
            </span>
          </div>
        </motion.div>

        {/* Right Side: Zoho Form inside the Glass Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {/* Restored the exact glass-card container classes from your original code */}
          <div className="glass-card w-full">
            {/* Restored the original heading */}
            <h3 className="font-display text-2xl font-bold p-8 text-white">
              Request Your Custom Quote
            </h3>

            <div className="w-full overflow-hidden bg-transparent">
              <iframe
                id="zohoFormIframe"
                src="https://forms.zohopublic.com/thoseguysprint1/form/ContactUsForm/formperma/tNviTn73HHow8fvZFEXTPGem1kk1LPpIS54ISfh98Io"
                title="Contact Us Form"
                className="w-full border-0 bg-transparent min-h-[1600px] min-[481px]:min-h-[1000px] md:min-h-[1000px] text-white"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteSection;
