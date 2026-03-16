import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";
import product9 from "@/assets/product-9.jpg";
import product10 from "@/assets/product-10.jpg";
import product11 from "@/assets/product-11.jpg";
import product12 from "@/assets/product-12.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  category: "tops" | "jackets" | "coats" | "dresses";
  sizes: string[];
  description: string;
  details: string[];
  isBestSeller?: boolean;
  isNew?: boolean;
  stock: number;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Navy Crew Neck Tee",
    price: 60,
    image: product1,
    rating: 4.8,
    reviews: 124,
    category: "tops",
    sizes: ["S", "M", "L", "XL"],
    description: "Premium cotton crew neck t-shirt inspired by the deep blues of the Tibetan sky. Soft, breathable fabric for all-day comfort.",
    details: ["100% Organic Cotton", "Regular fit", "Machine washable", "Made in Nepal"],
    isBestSeller: true,
    stock: 45,
  },
  {
    id: "2",
    name: "Classic Denim Jacket",
    price: 95,
    image: product2,
    rating: 4.7,
    reviews: 89,
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
    description: "Timeless denim jacket with subtle Tibetan-inspired detailing. Perfect layering piece for any season.",
    details: ["100% Cotton Denim", "Relaxed fit", "Button closure", "Two chest pockets"],
    isBestSeller: true,
    stock: 32,
  },
  {
    id: "3",
    name: "Blush Pink Polo",
    price: 55,
    image: product3,
    rating: 4.6,
    reviews: 67,
    category: "tops",
    sizes: ["S", "M", "L", "XL"],
    description: "Soft pink polo shirt crafted from premium piqué cotton. A fresh take on a classic silhouette.",
    details: ["100% Piqué Cotton", "Slim fit", "Ribbed collar", "Two-button placket"],
    isBestSeller: true,
    stock: 58,
  },
  {
    id: "4",
    name: "Beige Summer Coat",
    price: 120,
    image: product4,
    rating: 4.9,
    reviews: 156,
    category: "coats",
    sizes: ["S", "M", "L"],
    description: "Elegant lightweight coat in warm beige. Inspired by the earthy tones of the Himalayan plateau.",
    details: ["Wool blend", "Oversized fit", "Lined interior", "Side pockets"],
    isBestSeller: true,
    stock: 21,
  },
  {
    id: "5",
    name: "Charcoal Wool Overcoat",
    price: 180,
    image: product5,
    rating: 4.8,
    reviews: 98,
    category: "coats",
    sizes: ["S", "M", "L", "XL"],
    description: "Luxurious double-breasted overcoat in deep charcoal. Perfect for winter styling with Tibetan heritage influences.",
    details: ["80% Wool, 20% Cashmere", "Tailored fit", "Full lining", "Horn buttons"],
    isBestSeller: true,
    stock: 15,
  },
  {
    id: "6",
    name: "White Embroidered Blouse",
    price: 75,
    image: product6,
    rating: 4.5,
    reviews: 43,
    category: "tops",
    sizes: ["S", "M", "L"],
    description: "Delicate white blouse with subtle traditional embroidery along the neckline. Effortlessly elegant.",
    details: ["100% Linen", "Relaxed fit", "Hand-embroidered details", "Button cuffs"],
    isNew: true,
    stock: 38,
  },
  {
    id: "7",
    name: "Rust Henley Long Sleeve",
    price: 65,
    image: product7,
    rating: 4.7,
    reviews: 72,
    category: "tops",
    sizes: ["S", "M", "L", "XL"],
    description: "Warm rust-colored henley with a lived-in feel. The color is reminiscent of Tibetan monastery walls.",
    details: ["100% Organic Cotton", "Regular fit", "Three-button henley", "Ribbed cuffs"],
    isNew: true,
    stock: 50,
  },
  {
    id: "8",
    name: "Navy Knit Sweater",
    price: 85,
    image: product8,
    rating: 4.6,
    reviews: 55,
    category: "tops",
    sizes: ["S", "M", "L", "XL"],
    description: "Cozy navy knit sweater perfect for layering. Inspired by the deep indigo dyes of traditional Tibetan textiles.",
    details: ["Merino wool blend", "Relaxed fit", "Ribbed hem and cuffs", "Crew neckline"],
    isNew: true,
    stock: 42,
  },
  {
    id: "9",
    name: "Olive Cargo Jacket",
    price: 110,
    image: product9,
    rating: 4.4,
    reviews: 38,
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
    description: "Functional cargo jacket in earthy olive green. Built for adventure with multiple utility pockets.",
    details: ["Cotton-nylon blend", "Regular fit", "Zip closure", "Four cargo pockets"],
    stock: 27,
  },
  {
    id: "10",
    name: "Terracotta Wrap Dress",
    price: 90,
    image: product10,
    rating: 4.8,
    reviews: 112,
    category: "dresses",
    sizes: ["S", "M", "L"],
    description: "Stunning wrap dress in rich terracotta. The flowing silhouette echoes traditional Tibetan garment draping.",
    details: ["Silk blend", "Wrap style", "Self-tie belt", "Below-knee length"],
    isBestSeller: true,
    stock: 33,
  },
  {
    id: "11",
    name: "Cream Linen Shirt",
    price: 70,
    image: product11,
    rating: 4.5,
    reviews: 61,
    category: "tops",
    sizes: ["S", "M", "L", "XL"],
    description: "Relaxed linen shirt in natural cream. Perfect for warm-weather layering with an effortless aesthetic.",
    details: ["100% French Linen", "Relaxed fit", "Button-down collar", "Chest pocket"],
    stock: 44,
  },
  {
    id: "12",
    name: "Slate Blue Quilted Vest",
    price: 95,
    image: product12,
    rating: 4.7,
    reviews: 47,
    category: "jackets",
    sizes: ["S", "M", "L"],
    description: "Lightweight quilted vest in mountain-inspired slate blue. The perfect layering piece for transitional weather.",
    details: ["Recycled nylon shell", "Down alternative fill", "Snap closure", "Stand collar"],
    isNew: true,
    stock: 29,
  },
];
