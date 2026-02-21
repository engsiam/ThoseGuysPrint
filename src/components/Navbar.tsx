import logo from "@/assets/logo-navbar.png";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { label: "ABOUT US", href: "/about" },
  { label: "PORTFOLIO", href: "/portfolio" },
  { label: "RESOURCES", href: "/resources" },
  { label: "SERVICES", href: "/services" },
  { label: "ETA", href: "/eta" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();

    // If it's an anchor link on the current page
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Otherwise navigate to the page
      navigate(href);
      // FORCE SCROLL TO TOP instantly upon routing
     // window.scrollTo({ top: 0,left: 0, behavior: "instant" });
    }
    setIsOpen(false);
  };

  const isActiveRoute = (href: string) => location.pathname === href;

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#060607]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="flex items-center"
          >
            <img src={logo} alt="ThoseGuysPrint" className="h-8" />
          </a>

          <div className="hidden lg:flex items-center gap-9">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`cursor-pointer border-b-2 pb-1 font-display text-md uppercase leading-none tracking-[0.06em] transition-colors ${
                  isActiveRoute(item.href)
                    ? "border-primary text-primary"
                    : "border-transparent text-white hover:text-primary"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              className="ml-2 cursor-pointer rounded-full bg-primary px-10 py-3 font-display text-md uppercase leading-none tracking-[0.04em] text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Start Your Order
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-foreground lg:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/10 bg-[#060607] lg:hidden"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block cursor-pointer py-2 font-display text-md uppercase leading-none tracking-[0.06em] ${
                    isActiveRoute(item.href) ? "text-primary" : "text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, "/contact")}
                className="mt-3 block cursor-pointer rounded-full bg-primary px-6 py-3 text-center font-display text-md uppercase leading-none tracking-[0.04em] text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Start Your Order
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
