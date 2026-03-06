import CatalogPdf from "@/assets/2025-Catalog.pdf";
import badgeAsi from "@/assets/badge-asi.png";
import badgeDistributor from "@/assets/badge-distributor.png";
import badgeSage from "@/assets/badge-sage.png";
import logo from "@/assets/logo.png";
import PdfFlipbookModal from "@/components/PdfFlipbookModal";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Footer = () => {
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (path) => {
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(path);
    }
  };

  const productLinks = [
    { name: "Corporate Apparel", path: "/portfolio" },
    { name: "Hospitality Uniforms", path: "/portfolio" },
    { name: "Team Sportswear", path: "/portfolio" },
  ];

  const serviceLinks = [
    { name: "Custom Designs", path: "/services" },
    { name: "Dye Sublimation Printing", path: "/services" },
    { name: "Embroidery & Tackle Twill", path: "/services" },
    { name: "Cut & Sew Services", path: "/services" },
    { name: "Private Label Production", path: "/services" },
  ];

  const helpLinks = [
    { name: "Guarantee", path: "/guarantee" },
    { name: "Policy Page", path: "/return-policy" },
  ];

  return (
    <footer className="bg-[hsl(160,30%,10%)]">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 lg:pt-16 lg:pb-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Logo & Social */}
          <div className="flex flex-col items-center lg:items-start">
            <img src={logo} alt="ThoseGuysPrint" className="h-28" />
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://www.facebook.com/4ThoseGuysPrint"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://x.com/4ThoseGuysPrint"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://www.instagram.com/thoseguysprint/"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.linkedin.com/company/thoseguys-print"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Badges */}
          <div className="flex items-center gap-6 justify-center">
            <img
              src={badgeSage}
              alt="SAGE Supplier"
              className="h-12 w-20 md:w-28 object-contain opacity-80"
            />

            <img
              src={badgeAsi}
              alt="ASI Supplier"
              className="h-12 w-20 md:w-28 object-contain opacity-80"
            />

            <img
              src={badgeDistributor}
              alt="Distributor Central"
              className="h-12 w-20 md:w-28 object-contain opacity-80"
            />
          </div>
        </div>

        <div className="border-t border-[hsl(160,20%,20%)] mt-10 mb-10" />

        {/* Links Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Products */}
          <div>
            <h4 className="font-semibold text-white mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              {productLinks.map((item, index) => (
                <li key={index}>
                  <span
                    onClick={() => handleNav(item.path)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              {serviceLinks.map((item, index) => (
                <li key={index}>
                  <span
                    onClick={() => handleNav(item.path)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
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

          {/* Help */}
          <div>
            <h4 className="font-semibold text-white mb-4">Help</h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              {helpLinks.map((item, index) => (
                <li key={index}>
                  <span
                    onClick={() => handleNav(item.path)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {item.name}
                  </span>
                </li>
              ))}

              <li>
                <span
                  onClick={() => setIsPdfModalOpen(true)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Catalog
                </span>
              </li>
            </ul>

            <PdfFlipbookModal
              isOpen={isPdfModalOpen}
              onClose={() => setIsPdfModalOpen(false)}
              pdfFile={CatalogPdf}
            />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[hsl(160,20%,15%)] bg-[hsl(160,30%,8%)]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-center text-center">
          <p className="text-xs text-[hsl(0,0%,50%)]">
            © {new Date().getFullYear()} Those Guys Print Inc. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
