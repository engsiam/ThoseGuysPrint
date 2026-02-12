const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-sm">TG</span>
              </div>
              <span className="font-display text-xl tracking-wide">
                Those<span className="text-primary">Guys</span>Print
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              High-quality custom apparel crafted with precision and passion since 2016.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#products" className="hover:text-foreground transition-colors">Letterman Jackets</a></li>
              <li><a href="#products" className="hover:text-foreground transition-colors">Bomber Jackets</a></li>
              <li><a href="#products" className="hover:text-foreground transition-colors">Basketball Jerseys</a></li>
              <li><a href="#products" className="hover:text-foreground transition-colors">Soccer Jerseys</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-foreground transition-colors">Dye Sublimation</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Embroidery</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Cut & Sew</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Private Label</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#quote" className="hover:text-foreground transition-colors">Get a Quote</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Resources</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ThoseGuysPrint. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
