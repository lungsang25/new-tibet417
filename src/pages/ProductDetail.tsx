import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft, RotateCcw, Shield, Truck } from "lucide-react";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import StarRating from "@/components/StarRating";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState("");

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold mb-4">Product Not Found</h1>
        <Link to="/collections" className="text-accent hover:underline">Back to Collections</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    const size = selectedSize || product.sizes[1] || product.sizes[0];
    addItem(product, size);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <Link to="/collections" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Collections
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-secondary rounded-sm overflow-hidden aspect-[3/4]"
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">{product.name}</h1>
          <StarRating rating={product.rating} reviews={product.reviews} />
          <p className="font-display text-3xl font-bold text-foreground mt-4 mb-6">${product.price}</p>
          <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

          {/* Size selector */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-foreground mb-2">Select Size</h3>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-5 py-2.5 text-sm border rounded-sm transition-colors ${
                    selectedSize === size
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-foreground hover:border-foreground"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 text-sm font-medium tracking-wider hover:bg-primary/90 transition-colors rounded-sm mb-8"
          >
            <ShoppingBag className="w-5 h-5" />
            ADD TO CART
          </button>

          {/* Product details */}
          <div className="space-y-3 border-t pt-6">
            <h3 className="font-display text-lg font-semibold">Product Details</h3>
            <ul className="space-y-1">
              {product.details.map((d, i) => (
                <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-accent" /> {d}
                </li>
              ))}
            </ul>
          </div>

          {/* Footer notes */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <RotateCcw className="w-4 h-4 text-accent" /> 30 Days Return
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Truck className="w-4 h-4 text-accent" /> Free Shipping over $100
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-accent" /> 100% Original
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
