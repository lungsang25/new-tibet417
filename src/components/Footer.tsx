import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground mt-20">
    <div className="container mx-auto px-4 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-display text-2xl font-bold mb-4">TIBET417</h3>
          <p className="text-sm text-primary-foreground/70 leading-relaxed">
            Modern fashion inspired by the timeless beauty of Tibetan culture and the Himalayan landscape.
          </p>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold mb-4">Shop</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <Link to="/collections" className="hover:text-primary-foreground transition-colors">All Collections</Link>
            <Link to="/collections?category=tops" className="hover:text-primary-foreground transition-colors">Tops</Link>
            <Link to="/collections?category=jackets" className="hover:text-primary-foreground transition-colors">Jackets</Link>
            <Link to="/collections?category=coats" className="hover:text-primary-foreground transition-colors">Coats</Link>
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold mb-4">Company</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <Link to="/about" className="hover:text-primary-foreground transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-primary-foreground transition-colors">Contact</Link>
            <span className="cursor-default">Sustainability</span>
            <span className="cursor-default">Careers</span>
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold mb-4">Support</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <span className="cursor-default">FAQ</span>
            <span className="cursor-default">Shipping & Returns</span>
            <span className="cursor-default">Size Guide</span>
            <span className="cursor-default">Privacy Policy</span>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-sm text-primary-foreground/50">
        © 2026 Tibet417. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
