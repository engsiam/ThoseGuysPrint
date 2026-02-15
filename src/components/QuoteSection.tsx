import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Leaf, Award } from "lucide-react";

const QuoteSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="quote" className="section-padding mx-auto max-w-7xl">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Get Your Custom Quote
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Transform ideas into reality with our premium custom apparel services. Get a detailed quote within minutes.
          </p>

          <div className="mt-8 space-y-4">
            {[
              { icon: Award, label: "Industry leaders since 2016" },
              { icon: CheckCircle, label: "Free consultation and design support" },
              { icon: Send, label: "Rush delivery available" },
              { icon: Leaf, label: "100% satisfaction guaranteed" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{item.label}</span>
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

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {submitted ? (
            <div className="glass-card p-8 text-center sm:p-12">
              <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold mb-2">Thank You!</h3>
              <p className="text-muted-foreground">We'll get back to you within minutes.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card space-y-5 p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold mb-2">Request Your Custom Quote</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">First Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-muted border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Last Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-muted border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Email *</label>
                <input
                  type="email"
                  required
                  className="w-full bg-muted border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="john@company.com"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Company Name *</label>
                <input
                  type="text"
                  required
                  className="w-full bg-muted border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Your Company"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Phone Number *</label>
                <input
                  type="tel"
                  required
                  className="w-full bg-muted border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Project Details</label>
                <textarea
                  rows={3}
                  className="w-full bg-muted border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-3.5 rounded-md font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Send Now
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteSection;
