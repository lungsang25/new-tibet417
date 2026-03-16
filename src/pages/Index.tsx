import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroSlider from "@/components/HeroSlider";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 6);
const latestCollection = products.filter((p) => p.isNew || !p.isBestSeller).slice(0, 6);

const Index = () => {
  return (
    <div>
      <HeroSlider />

      {/* Best Sellers */}
      <section className="container mx-auto px-4 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">Best Sellers</h2>
          <p className="text-muted-foreground">Our most loved pieces, chosen by you</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 lg:gap-8">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Divider banner */}
      <section className="bg-secondary py-16 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Crafted with Purpose
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Each piece in our collection is inspired by the rich heritage of Tibetan craftsmanship,
            reimagined for the modern wardrobe.
          </p>
          <Link
            to="/about"
            className="inline-block border border-primary text-primary px-8 py-3 text-sm font-medium tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors rounded-sm"
          >
            OUR STORY
          </Link>
        </motion.div>
      </section>

      {/* Latest Collection */}
      <section className="container mx-auto px-4 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">Latest Collection</h2>
          <p className="text-muted-foreground">Fresh arrivals for the new season</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {latestCollection.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/collections"
            className="inline-block bg-primary text-primary-foreground px-10 py-3 text-sm font-medium tracking-wider hover:bg-primary/90 transition-colors rounded-sm"
          >
            VIEW ALL COLLECTIONS
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
