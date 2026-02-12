import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[hsl(160,30%,10%)]">
      {/* Top section: Logo + Social + Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
          {/* Logo & Social */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">TG</span>
              </div>
              <span className="font-display text-2xl text-white tracking-wide">
                Those<span className="text-primary">Guys</span>Print
              </span>
            </div>
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"><Facebook size={18} /></a>
              <a href="#" className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"><Twitter size={18} /></a>
              <a href="#" className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Badges area */}
          <div className="flex items-center gap-8">
            <div className="text-center text-white">
              <div className="w-16 h-16 rounded-full border-2 border-[hsl(0,0%,50%)] flex items-center justify-center mx-auto">
                <span className="text-xs font-bold leading-tight">2025<br/>SAGE</span>
              </div>
              <p className="text-[10px] text-[hsl(0,0%,60%)] mt-1">Rated Supplier</p>
            </div>
            <div className="text-center text-white">
              <div className="w-16 h-16 rounded-full border-2 border-[hsl(0,0%,50%)] flex items-center justify-center mx-auto">
                <span className="text-xs font-bold leading-tight">ASI<br/>5-Star</span>
              </div>
              <p className="text-[10px] text-[hsl(0,0%,60%)] mt-1">Supplier</p>
            </div>
            <div className="text-center text-white">
              <div className="w-16 h-16 rounded-full border-2 border-[hsl(0,0%,50%)] flex items-center justify-center mx-auto">
                <span className="text-[10px] font-bold leading-tight">Distributor<br/>Central</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[hsl(160,20%,20%)] mt-10 mb-10" />

        {/* Links grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li><a href="#products" className="hover:text-white transition-colors">Corporate Apparel</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Hospitality Uniforms</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Team Sportswear</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li><a href="#services" className="hover:text-white transition-colors">Custom Design</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Dye Sublimation Printing</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Embroidery & Tackle Twill</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Cut & Sew Customization</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Private Label Production</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li>Beacon NY, USA</li>
              <li>Sialkot Pakistan</li>
              <li className="pt-2">914-721-0765</li>
              <li><a href="mailto:info@thoseguysprint.com" className="hover:text-white transition-colors">info@thoseguysprint.com</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Help</h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li><a href="#" className="hover:text-white transition-colors">Guarantee</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Policy Page</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Catalog</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[hsl(160,20%,15%)] bg-[hsl(160,30%,8%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[hsl(0,0%,50%)]">
            © {new Date().getFullYear()} Those Guys Print Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-[hsl(0,0%,50%)]">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
