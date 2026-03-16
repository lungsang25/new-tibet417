import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

const Contact = () => (
  <div className="container mx-auto px-4 lg:px-8 py-12 max-w-4xl">
    <h1 className="font-display text-4xl font-bold text-foreground mb-8 text-center">Get in Touch</h1>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-accent mt-0.5" />
          <div>
            <h3 className="font-medium text-foreground">Address</h3>
            <p className="text-sm text-muted-foreground">417 Mountain View Road, Kathmandu, Nepal</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-accent mt-0.5" />
          <div>
            <h3 className="font-medium text-foreground">Email</h3>
            <p className="text-sm text-muted-foreground">hello@tibet417.com</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-accent mt-0.5" />
          <div>
            <h3 className="font-medium text-foreground">Phone</h3>
            <p className="text-sm text-muted-foreground">+977 1 234 5678</p>
          </div>
        </div>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Message sent! We'll get back to you soon.");
        }}
        className="space-y-4"
      >
        <input type="text" placeholder="Your Name" required className="w-full px-3 py-2.5 bg-background border rounded-sm text-sm" />
        <input type="email" placeholder="Your Email" required className="w-full px-3 py-2.5 bg-background border rounded-sm text-sm" />
        <textarea placeholder="Your Message" rows={5} required className="w-full px-3 py-2.5 bg-background border rounded-sm text-sm resize-none" />
        <button type="submit" className="w-full bg-primary text-primary-foreground py-3 text-sm font-medium rounded-sm hover:bg-primary/90 transition-colors">
          SEND MESSAGE
        </button>
      </motion.form>
    </div>
  </div>
);

export default Contact;
