import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Star,
  Truck,
} from "lucide-react";
import React, { useRef, useState } from "react";

// Import your assets here
import clientAvatar from "@/assets/Corporate-Graphics-Solutions.webp";

import factoryTexture from "@/assets/Our-Story-Hero-Image-scaled.webp";
import backgroundImage from "@/assets/Service-Page-Hero-Banner.webp";

const Contact = () => {
  // --- File Upload Logic ---
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <CommonLayout>
      <div className="bg-[#f8fafc] text-[#0f172a]">
        {/* --- Hero Section --- */}
        <section
          className="relative isolate overflow-hidden bg-[#111827] py-20 sm:py-24"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          {/* Background Image/Texture */}
          <div className="absolute inset-0 -z-10 h-full w-full">
            {/* Use a dark texture image or color here matching the top of image_d722c3.jpg */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
            {/* <img src={contactHeroBg} alt="Texture" className="h-full w-full object-cover opacity-30" /> */}
          </div>

          <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl"
            >
              Need Pricing Fast?
              <br />
              Let's Get You a Quote.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-6 text-lg leading-8 text-gray-300"
            >
              Fill out a quick form and our team will respond within 15-30
              minutes.
            </motion.p>
          </div>
        </section>

        {/* --- Form Section --- */}
        <section className="relative -mt-10 px-4 sm:px-6 lg:px-8 pb-20">
          <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-xl sm:p-12">
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl font-bold text-[#111827]">
                Tell Us What You Need
              </h2>
              <p className="mt-2 text-sm text-[#6b7280]">
                We'll get back to you with a custom quote tailored to your
                requirements.
              </p>
            </div>

            <iframe
              id="zohoFormIframe"
              title="Contact Us Form"
              src="https://forms.zohopublic.com/thoseguysprint1/form/ContactUsForm/formperma/tNviTn73HHow8fvZFEXTPGem1kk1LPpIS54ISfh98Io"
              className="w-full border-0 bg-transparent min-h-[850px] min-[481px]:min-h-[1074px] md:min-h-[850px]"
              loading="lazy"
            />
          </div>
        </section>

        {/* --- Direct Contact Info --- */}
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold text-[#111827]">
              Get In Touch Directly
            </h2>
            <p className="mt-3 text-sm text-[#6b7280]">
              Need immediate assistance? Reach out to us through any of these
              channels.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {/* Call Us */}
              <div className="flex flex-col items-center rounded-xl bg-white p-8 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#ecf7e9] text-[#009945]">
                  <Phone size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#111827]">Call Us</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Speak directly with our team
                </p>
                <p className="mt-4 text-sm font-bold text-[#009945]">
                  914-721-0765
                </p>
              </div>

              {/* Email Us */}
              <div className="flex flex-col items-center rounded-xl bg-white p-8 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#ecf7e9] text-[#009945]">
                  <Mail size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#111827]">Email Us</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Send us your inquiries
                </p>
                <p className="mt-4 text-sm font-bold text-[#009945]">
                  info@thoseguysprint.com
                </p>
              </div>

              {/* Visit Us */}
              <div className="flex flex-col items-center rounded-xl bg-white p-8 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#ecf7e9] text-[#009945]">
                  <MapPin size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#111827]">Visit Us</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Come to our location
                </p>
                <p className="mt-4 text-sm font-bold text-[#009945] text-center">
                  2522 South Road #1002
                  <br /> Poughkeepsie, New York 12601
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Bottom Testimonial & Delivery --- */}
        <section className="relative overflow-hidden py-20">
          {/* Dark Background Image */}
          <div
            className="absolute inset-0 bg-[#111827]"
            style={{ backgroundImage: `url(${factoryTexture})` }}
          ></div>

          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid overflow-hidden rounded-2xl bg-[#ecf7e9] shadow-2xl md:grid-cols-2">
              {/* Left: Testimonial */}
              <div className="p-8 sm:p-12">
                <h3 className="font-display text-2xl font-bold text-[#111827]">
                  Those guys print fast!
                </h3>
                <div className="mt-3 flex text-[#f59e0b]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill="currentColor"
                      className="stroke-none"
                    />
                  ))}
                </div>
                <p className="mt-6 text-sm italic leading-relaxed text-[#4b5563]">
                  "Not only did they help us create a completely custom jersey,
                  but they went above and beyond and helped us much as they
                  could with tracking without my request. I truly feel that they
                  cared about my order as much as I did and that is rare to find
                  these days!"
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-200">
                    <img
                      src={clientAvatar}
                      alt="Client"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111827]">
                      Dana Thomas
                    </p>
                    <p className="text-xs text-[#6b7280]">
                      Corporate Graphic Solutions
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Delivery Options */}
              <div className="bg-white p-8 sm:p-12 flex flex-col justify-center">
                <h4 className="font-display text-lg font-bold text-[#111827] mb-6">
                  Fast Delivery Options
                </h4>
                <ul className="space-y-5">
                  <li className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#ecf7e9] text-[#009945]">
                      <Clock size={14} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#111827]">
                        Rush Service
                      </p>
                      <p className="text-xs text-[#6b7280]">
                        For when you need it yesterday
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#ecf7e9] text-[#009945]">
                      <Truck size={14} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#111827]">
                        7-10 Business Days Standard
                      </p>
                      <p className="text-xs text-[#6b7280]">
                        Our most popular turnaround time
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#ecf7e9] text-[#009945]">
                      <CheckCircle2 size={14} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#111827]">
                        12-15 Business Days Economy
                      </p>
                      <p className="text-xs text-[#6b7280]">
                        Best value for non-urgent orders
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </CommonLayout>
  );
};

export default Contact;
