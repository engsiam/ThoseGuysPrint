import badgeAsi from "@/assets/badge-asi.png";
import badgeDistributor from "@/assets/badge-distributor.png";
import badgeSage from "@/assets/badge-sage.png";
import logo from "@/assets/logo.png";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-[hsl(160,30%,10%)]">
      {/* Top section: Logo + Social + Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 lg:pt-16 lg:pb-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
          {/* Logo & Social */}
          <div className="flex flex-col items-center lg:items-start">
            <img src={logo} alt="ThoseGuysPrint" className="h-28" />
            <div className="flex items-center gap-4 mt-2">
              <a
                href="#"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="text-[hsl(0,0%,70%)] hover:text-white transition-colors"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Badges area */}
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
              Company
            </h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/about");
                  }}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/portfolio");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/services");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li>
                <a
                  href="/resources"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/resources");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Resources
                </a>
              </li>
              <li>
                <a
                  href="/eta"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/eta");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Order Status
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Catalog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Guarantee
                </a>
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
            <h4 className="font-display font-semibold text-white mb-4">
              Legal
            </h4>
            <ul className="space-y-2 text-sm text-[hsl(0,0%,60%)]">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Sitemap
                </a>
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
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
              }}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
