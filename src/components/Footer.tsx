import CatalogPdf from "@/assets/2025-Catalog.pdf";
import badgeAsi from "@/assets/badge-asi.png";
import badgeDistributor from "@/assets/badge-distributor.png";
import badgeSage from "@/assets/badge-sage.png";
import logo from "@/assets/logo.png";
import PdfFlipbookModal from "@/components/PdfFlipbookModal";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

import { useState } from "react";

const Footer = () => {
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  return (
    <footer className="bg-[hsl(160,30%,10%)]">
      {/* Top section: Logo + Social + Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 lg:pt-16 lg:pb-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Logo & Social */}
          <div className="flex flex-col items-center lg:items-start">
            <img src={logo} alt="ThoseGuysPrint" className="h-28" />
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://www.facebook.com/4ThoseGuysPrint"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://x.com/4ThoseGuysPrint"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://www.instagram.com/thoseguysprint/"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.linkedin.com/company/thoseguys-print"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Badges Area */}
          <div className="flex items-center gap-4 sm:gap-6 justify-center flex-nowrap">
            <img
              src={badgeSage}
              alt="2025 SAGE Rated Supplier"
              className="h-10 sm:h-12 lg:h-14 opacity-80"
            />
            <img
              src={badgeAsi}
              alt="ASI 5-Star Supplier"
              className="h-10 sm:h-12 lg:h-14 opacity-80"
            />
            <img
              src={badgeDistributor}
              alt="Distributor Central"
              className="h-10 sm:h-12 lg:h-14 opacity-80"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[hsl(160,20%,20%)] mt-10 mb-10" />

        {/* Links grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              Products
            </h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-white transition-colors"
                >
                  Corporate Apparel
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-white transition-colors"
                >
                  Hospitality Uniforms
                </Link>
              </li>

              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-white transition-colors"
                >
                  Team Sportswear
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li>
                <Link
                  to="/services"
                  className="hover:text-white transition-colors"
                >
                  Custom Designs
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-white transition-colors"
                >
                  Dye Sublimation Printing
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-white transition-colors"
                >
                  Embroidery & Tackle Twill
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-white transition-colors"
                >
                  Cut & Sew Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-white transition-colors"
                >
                  Private Label Production
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li>Beacon NY, USA</li>
              <li>Sialkot Pakistan</li>
              <li className="pt-2">914-721-0765</li>
              <li>
                <a
                  href="mailto:info@thoseguysprint.com"
                  className="hover:text-white transition-colors"
                >
                  info@thoseguysprint.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Help</h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li>
                <Link
                  to="/guarantee"
                  className="hover:text-white transition-colors"
                >
                  Guarantee
                </Link>
              </li>
              <li>
                <Link
                  to="/return-policy"
                  className="hover:text-white transition-colors"
                >
                  Policy Page
                </Link>
              </li>
              <li>
                <Link
                   to="#"
                    onClick={() => setIsPdfModalOpen(true)}
                  className="hover:text-white transition-colors"
                >
                  Catalog
                 
                </Link>
                <PdfFlipbookModal
                    isOpen={isPdfModalOpen}
                    onClose={() => setIsPdfModalOpen(false)}
                    pdfFile={CatalogPdf}
                  />
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[hsl(160,20%,15%)] bg-[hsl(160,30%,8%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[hsl(0,0%,50%)]">
            © {new Date().getFullYear()} Those Guys Print Inc. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-[hsl(0,0%,50%)]">
            <Link to="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
