import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import StarRating from "./StarRating";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const ProductCard = ({ product }: { product: Product }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, selectedSize);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden rounded-sm bg-secondary aspect-[3/4] mb-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {product.isNew && (
            <span className="absolute top-3 left-3 bg-badge-new text-card text-xs px-2 py-1 rounded-sm font-medium">NEW</span>
          )}
          {product.isBestSeller && (
            <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs px-2 py-1 rounded-sm font-medium">BEST SELLER</span>
          )}
        </div>
        <div className="space-y-1.5">
          <h3 className="font-body text-sm font-medium text-foreground group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <StarRating rating={product.rating} reviews={product.reviews} />
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-semibold text-foreground">${product.price}</span>
          </div>
          {/* Size selector */}
          <div className="flex items-center gap-1.5 pt-1">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedSize(size);
                }}
                className={`text-xs px-2 py-1 border rounded-sm transition-colors ${
                  selectedSize === size
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-foreground"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
          <button
            onClick={handleAddToCart}
            className="mt-2 w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors rounded-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
