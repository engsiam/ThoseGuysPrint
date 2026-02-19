import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Mail,
  MapPin,
  Phone,
  Star,
  Truck,
  UploadCloud,
  User,
  X,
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
        <section className="relative isolate overflow-hidden bg-[#111827] py-20 sm:py-24" style={{ backgroundImage: `url(${backgroundImage})` }}>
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

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              {/* Name Row */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <User size={18} strokeWidth={1.5} />
                    </div>
                    <input
                      type="text"
                      className="w-full rounded border border-gray-300 pl-10 pr-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all"
                    />
                  </div>
                  <p className="text-[10px] text-gray-400">First Name</p>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wide opacity-0 select-none hidden sm:block">
                    Last Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full rounded border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all"
                    />
                  </div>
                  <p className="text-[10px] text-gray-400">Last Name</p>
                </div>
              </div>

              {/* Email & Company */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Mail size={18} strokeWidth={1.5} />
                    </div>
                    <input
                      type="email"
                      className="w-full rounded border border-gray-300 pl-10 pr-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Building2 size={18} strokeWidth={1.5} />
                    </div>
                    <input
                      type="text"
                      className="w-full rounded border border-gray-300 pl-10 pr-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Phone & Source */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Phone size={18} strokeWidth={1.5} />
                    </div>
                    <input
                      type="text"
                      className="w-full rounded border border-gray-300 pl-10 pr-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    How Did You Hear About Us?
                  </label>
                  <div className="relative">
                    <select className="w-full rounded border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all bg-white text-gray-600 appearance-none cursor-pointer">
                      <option value=""></option>
                      <option value="Google">Google Search</option>
                      <option value="Social">Social Media</option>
                      <option value="Referral">Referral</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-400">
                      <ChevronDown size={16} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                  Project Details
                </label>
                <textarea
                  rows={5}
                  className="w-full resize-none rounded border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all"
                ></textarea>
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                  File Upload
                </label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full rounded border border-dashed border-gray-300 px-6 py-5 flex items-center justify-between text-sm text-gray-500 hover:bg-gray-50 hover:border-[#009945] transition-all cursor-pointer group"
                >
                  <span className="group-hover:text-[#009945]">
                    Choose File(s)
                  </span>
                  <UploadCloud
                    size={20}
                    className="text-gray-400 group-hover:text-[#009945]"
                  />
                </div>

                {/* Preview */}
                {selectedFile && (
                  <div className="flex items-center justify-between mt-3 p-3 border border-gray-200 rounded bg-gray-50">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="h-10 w-10 flex-shrink-0 bg-white rounded border flex items-center justify-center overflow-hidden">
                        {selectedFile.type.startsWith("image/") ? (
                          <img
                            src={URL.createObjectURL(selectedFile)}
                            alt="Preview"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <FileText size={20} className="text-gray-500" />
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-700 truncate max-w-[200px]">
                          {selectedFile.name}
                        </span>
                        <span className="text-xs text-gray-500">
                          {(selectedFile.size / 1024).toFixed(0)}KB
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={handleRemoveFile}
                      className="p-1 hover:text-red-500 text-gray-400"
                    >
                      <X size={18} />
                    </button>
                  </div>
                )}
              </div>

              <button className="w-full rounded bg-[#009945] py-4 text-sm font-bold text-white transition-all hover:bg-[#007a37] shadow-lg hover:-translate-y-0.5 uppercase tracking-wide">
                Send Now
              </button>
            </form>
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
          <div className="absolute inset-0 bg-[#111827]" style={{ backgroundImage: `url(${factoryTexture})` }}>
            
          </div>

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
