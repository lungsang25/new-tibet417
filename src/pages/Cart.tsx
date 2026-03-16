import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const Cart = () => {
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
        <h1 className="font-display text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
        <Link
          to="/collections"
          className="inline-block bg-primary text-primary-foreground px-8 py-3 text-sm font-medium tracking-wider hover:bg-primary/90 transition-colors rounded-sm"
        >
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <h1 className="font-display text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <motion.div
              key={`${item.product.id}-${item.size}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-4 p-4 bg-card border rounded-sm"
            >
              <Link to={`/product/${item.product.id}`} className="w-24 h-32 bg-secondary rounded-sm overflow-hidden flex-shrink-0">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Link to={`/product/${item.product.id}`} className="font-medium text-foreground hover:text-accent transition-colors">
                    {item.product.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                      className="p-1 border rounded-sm hover:bg-secondary transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                      className="p-1 border rounded-sm hover:bg-secondary transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="font-display text-lg font-semibold">${item.product.price * item.quantity}</span>
                  <button
                    onClick={() => {
                      removeItem(item.product.id, item.size);
                      toast.success("Item removed from cart");
                    }}
                    className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-card border rounded-sm p-6 h-fit sticky top-24">
          <h2 className="font-display text-xl font-semibold mb-6">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Items ({totalItems})</span>
              <span className="font-medium">${totalPrice}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium">{totalPrice >= 100 ? "Free" : "$10"}</span>
            </div>
            <div className="border-t pt-3 flex justify-between">
              <span className="font-semibold text-foreground">Total</span>
              <span className="font-display text-xl font-bold">${totalPrice + (totalPrice >= 100 ? 0 : 10)}</span>
            </div>
          </div>
          <button
            onClick={() => toast.info("Checkout coming soon! Stripe integration will be added when backend is connected.")}
            className="mt-6 w-full bg-primary text-primary-foreground py-3 text-sm font-medium tracking-wider hover:bg-primary/90 transition-colors rounded-sm"
          >
            PROCEED TO CHECKOUT
          </button>
          <Link
            to="/collections"
            className="block text-center mt-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
