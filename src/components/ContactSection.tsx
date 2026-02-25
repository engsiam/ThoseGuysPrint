import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";

// --- Helper: File Size Formatter ---
const formatFileSize = (bytes: number) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(0)) + " " + sizes[i];
};

const Contact = () => {
  // --- File Upload State ---
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <section id="consult" className="bg-[#e6f4ea] pt-20 pb-20 md:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* --- Left Side: Form --- */}
          <div className="lg:col-span-8 bg-white p-8 sm:p-12 shadow-sm rounded-lg">
            {/* <div className="text-center mb-10">
              <h2 className="font-display text-3xl font-bold text-[#111827]">
                Ready to Bring Your
                <br /> Ideas to Life?
              </h2>
              <p className="mt-4 text-sm text-[#4b5563]">
                Get in touch with our team to discuss your custom apparel
                project and receive a personalized quote.
              </p>
            </div> */}

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {/* Restored the exact glass-card container classes from your original code */}
              <div className="w-full">
                {/* Restored the original heading */}
               <div className="text-center mb-10">
              <h2 className="font-display text-3xl font-bold text-black mt-10">
                Ready to Bring Your
                <br /> Ideas to Life?
              </h2>
              <p className="mt-4 text-sm text-black">
                Get in touch with our team to discuss your custom apparel
                project and receive a personalized quote.
              </p>
            </div>

                <div className="w-full overflow-hidden bg-transparent">
                  <iframe
                    id="zohoFormIframe"
                    title="Contact Us Form"
                    src="https://forms.zohopublic.com/thoseguysprint1/form/ContactUsForm/formperma/tNviTn73HHow8fvZFEXTPGem1kk1LPpIS54ISfh98Io"
                    className="w-full border-0 bg-transparent min-h-[1600px] min-[481px]:min-h-[1074px] md:min-h-[1074px]"
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* --- Right Side: Black Info Box --- */}
          <div className="lg:col-span-4 lg:sticky lg:top-8 h-full">
            <div className="bg-[#1f1a1f] p-8 text-white shadow-xl rounded-xl relative overflow-hidden">
              {/* Decorative Blur */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#009945]/10 rounded-full blur-3xl -mr-10 -mt-10"></div>

              <h3 className="font-display text-2xl font-bold relative z-10">
                Schedule a Consultation
              </h3>
              <p className="mt-4 text-sm text-gray-300 leading-relaxed relative z-10">
                Prefer to speak directly with our team? Book a call to discuss
                your custom apparel needs in detail.
              </p>

              <Link
                to="/contact"
                className="mt-8 flex w-full items-center justify-center rounded-full bg-white py-3.5 text-sm font-bold text-[#1f1a1f] hover:bg-gray-100 transition-colors shadow-lg relative z-10"
              >
                Book a Call
              </Link>

              <div className="mt-10 space-y-5 pt-6 border-t border-white/10 relative z-10">
                <div className="flex items-center gap-4 text-sm group cursor-pointer">
                  <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#009945] transition-colors">
                    <Mail size={18} className="text-white" />
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors break-all">
                    info@thoseguysprint.com
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm group cursor-pointer">
                  <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#009945] transition-colors">
                    <Phone size={18} className="text-white" />
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors">
                    914-721-0765
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
