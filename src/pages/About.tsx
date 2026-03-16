import { motion } from "framer-motion";
import hero2 from "@/assets/hero-2.jpg";

const About = () => (
  <div>
    <section className="relative h-[40vh] overflow-hidden">
      <img src={hero2} alt="About Tibet417" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
        <h1 className="font-display text-5xl font-bold text-card">Our Story</h1>
      </div>
    </section>

    <section className="container mx-auto px-4 lg:px-8 py-16 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-6 text-muted-foreground leading-relaxed">
        <p>
          Tibet417 was born from a deep reverence for Tibetan culture and a passion for modern fashion. 
          We believe that clothing can be a bridge between ancient wisdom and contemporary expression.
        </p>
        <p>
          Each piece in our collection draws inspiration from the dramatic landscapes of the Himalayan plateau — 
          the deep navy of twilight skies, the warm terracotta of monastery walls, and the pure whites of snow-capped peaks.
        </p>
        <p>
          We work with artisan communities to ensure every garment honors traditional craftsmanship while meeting 
          the highest standards of modern sustainable fashion. Our commitment is to quality, authenticity, and respect 
          for the culture that inspires us.
        </p>
      </motion.div>
    </section>
  </div>
);

export default About;
