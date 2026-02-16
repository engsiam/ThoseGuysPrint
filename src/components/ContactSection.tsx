import React, { useState, useRef } from "react";
import { 
  Mail, 
  Phone, 
  UploadCloud, 
  User, 
  Building2, 
  Smartphone, 
  X, 
  FileText,
  CheckCircle2
} from "lucide-react";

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
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl font-bold text-[#111827]">
                Ready to Bring Your<br /> Ideas to Life?
              </h2>
              <p className="mt-4 text-sm text-[#4b5563]">
                Get in touch with our team to discuss your custom apparel project and receive a personalized quote.
              </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              
              {/* Name Row */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <User size={18} />
                    </div>
                    <input 
                      type="text" 
                      placeholder="First Name"
                      className="w-full rounded-md border border-gray-300 pl-10 pr-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all" 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700 opacity-0 select-none hidden sm:block">
                    Last Name
                  </label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Last Name"
                      className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all" 
                    />
                  </div>
                </div>
              </div>

              {/* Email & Company Row */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Mail size={18} />
                    </div>
                    <input 
                      type="email" 
                      placeholder="you@company.com"
                      className="w-full rounded-md border border-gray-300 pl-10 pr-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all" 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Building2 size={18} />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Your Company"
                      className="w-full rounded-md border border-gray-300 pl-10 pr-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all" 
                    />
                  </div>
                </div>
              </div>

              {/* Phone & Source Row */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Smartphone size={18} />
                    </div>
                    <input 
                      type="text" 
                      placeholder="+1 (555) 000-0000"
                      className="w-full rounded-md border border-gray-300 pl-10 pr-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all" 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">
                    How Did You Hear About Us?
                  </label>
                  <div className="relative">
                    <select className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all bg-white text-gray-500 appearance-none cursor-pointer">
                      <option value="">Select Option</option>
                      <option value="Google">ASI</option>
                      <option value="Social">SAGE</option>
                      <option value="Referral">Sales Rep</option>
                      <option value="Other">Search engine</option>
                      <option value="Other">Trend Show</option>
                    </select>
                    {/* Custom Arrow */}
                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-400">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700">
                  Project Details
                </label>
                <textarea 
                  rows={5} 
                  placeholder="Tell us about your project timeline, quantities, and requirements..."
                  className="w-full resize-none rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#009945] focus:ring-1 focus:ring-[#009945] transition-all"
                ></textarea>
              </div>

              {/* File Upload Area */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">
                  File Upload
                </label>
                
                {/* Hidden Input */}
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />

                {/* Upload Box (Clickable) */}
                <div 
                  onClick={triggerFileInput}
                  className="w-full rounded-md border border-dashed border-gray-300 px-6 py-8 flex flex-col items-center justify-center text-sm text-gray-500 hover:bg-gray-50 hover:border-[#009945] transition-all cursor-pointer group bg-gray-50/50"
                >
                  <div className="p-3 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                    <UploadCloud size={24} className="text-gray-400 group-hover:text-[#009945]" />
                  </div>
                  <span className="font-medium text-gray-700 group-hover:text-[#009945]">Click to upload</span>
                  <span className="text-xs text-gray-400 mt-1">SVG, PNG, JPG or PDF (max. 10MB)</span>
                </div>

                {/* Selected File Preview Card */}
                {selectedFile && (
                  <div className="flex items-center justify-between mt-3 p-3 border border-gray-200 rounded-md bg-white shadow-sm animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center gap-3 overflow-hidden">
                      {/* File Icon/Preview */}
                      <div className="h-10 w-10 flex-shrink-0 bg-gray-100 rounded flex items-center justify-center overflow-hidden border border-gray-200">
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
                      
                      {/* File Info */}
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-sm font-medium text-gray-700 truncate max-w-[180px] sm:max-w-[300px]">
                          {selectedFile.name}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>{formatFileSize(selectedFile.size)}</span>
                          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                          <span className="text-[#009945] flex items-center gap-1"><CheckCircle2 size={10} /> Ready</span>
                        </div>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button 
                      onClick={handleRemoveFile}
                      className="p-1.5 hover:bg-red-50 rounded-full text-gray-400 hover:text-red-500 transition-colors"
                      title="Remove file"
                    >
                      <X size={18} />
                    </button>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button className="w-full rounded-md bg-[#009945] py-4 text-sm font-bold text-white transition-all hover:bg-[#007a37] shadow-sm uppercase tracking-wider mt-4 hover:shadow-lg hover:-translate-y-0.5">
                Send Request
              </button>
            </form>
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
                Prefer to speak directly with our team? Book a call to discuss your custom apparel needs in detail.
              </p>
              
              <a 
                href="#" 
                className="mt-8 flex w-full items-center justify-center rounded-full bg-white py-3.5 text-sm font-bold text-[#1f1a1f] hover:bg-gray-100 transition-colors shadow-lg relative z-10"
              >
                Book a Call
              </a>

              <div className="mt-10 space-y-5 pt-6 border-t border-white/10 relative z-10">
                <div className="flex items-center gap-4 text-sm group cursor-pointer">
                  <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#009945] transition-colors">
                    <Mail size={18} className="text-white" />
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors break-all">info@thoseguysprint.com</span>
                </div>
                <div className="flex items-center gap-4 text-sm group cursor-pointer">
                  <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#009945] transition-colors">
                    <Phone size={18} className="text-white" />
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors">914-721-0765</span>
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