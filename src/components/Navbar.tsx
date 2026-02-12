import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo-navbar.png";

const navItems = [
  { label: "ABOUT US", href: "#about" },
  { label: "PORTFOLIO", href: "#products" },
  { label: "SERVICES", href: "#services" },
  { label: "CONTACT", href: "#quote" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center">
            <img src={logo} alt="ThoseGuysPrint" className="h-7" />
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wider cursor-pointer"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#quote"
              onClick={(e) => handleNavClick(e, "#quote")}
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-md text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
            >
              Start Your Order
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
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
            className="md:hidden bg-background border-t border-border"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    handleNavClick(e, item.href);
                    setIsOpen(false);
                  }}
                  className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wider py-2 cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#quote"
                onClick={(e) => {
                  handleNavClick(e, "#quote");
                  setIsOpen(false);
                }}
                className="block bg-primary text-primary-foreground px-6 py-2.5 rounded-md text-sm font-semibold text-center hover:bg-primary/90 transition-colors cursor-pointer"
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
