import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/collections?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b">
      <nav className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        {/* Logo */}
        <Link to="/" className="font-display text-2xl font-bold tracking-wider text-primary">
          TIBET417
        </Link>

        {/* Center nav - desktop */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/collections" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors tracking-wide">
            All Collections
          </Link>
          <Link to="/about" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors tracking-wide">
            About
          </Link>
          <Link to="/contact" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors tracking-wide">
            Contact
          </Link>
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-foreground/70 hover:text-foreground transition-colors">
            <Search className="w-5 h-5" />
          </button>

          {/* Profile */}
          <Link to="/profile" className="p-2 text-foreground/70 hover:text-foreground transition-colors">
            <User className="w-5 h-5" />
          </Link>

          {/* Cart */}
          <Link to="/cart" className="p-2 text-foreground/70 hover:text-foreground transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-accent text-accent-foreground text-xs w-5 h-5 flex items-center justify-center rounded-full font-medium">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile menu toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-foreground/70 hover:text-foreground">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Search bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t overflow-hidden"
          >
            <form onSubmit={handleSearch} className="container mx-auto px-4 py-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                autoFocus
              />
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t overflow-hidden bg-card"
          >
            <div className="flex flex-col px-4 py-4 gap-3">
              <Link to="/collections" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-2">All Collections</Link>
              <Link to="/about" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-2">About</Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-2">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
