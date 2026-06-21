"use client";

import { motion, Variants } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Sparkles, Heart, Crown, Star, Camera, Droplets } from "lucide-react";

const services = [
  {
    title: "Bridal Makeup",
    price: "₹10,000 – ₹60,000+",
    description: "Flawless traditional or contemporary bridal looks tailored to your features. Includes standard, premium, and luxury celebrity tiers.",
    icon: <Crown className="w-6 h-6 stroke-1" />,
  },
  {
    title: "Engagement & Reception",
    price: "₹5,000 – ₹25,000",
    description: "Soft glam for engagement ceremonies and bold, glamorous evening looks to shine under reception lights.",
    icon: <Heart className="w-6 h-6 stroke-1" />,
  },
  {
    title: "Party & Family Makeup",
    price: "₹2,000 – ₹15,000",
    description: "Elevated evening makeup for special events. Premium party looks and family makeup available.",
    icon: <Star className="w-6 h-6 stroke-1" />,
  },
  {
    title: "Photoshoot Makeup",
    price: "₹5,000 – ₹30,000",
    description: "High-definition camera-ready makeup, flawless under bright studio lights and 4K lenses.",
    icon: <Camera className="w-6 h-6 stroke-1" />,
  },
  {
    title: "Add-Ons & Base Upgrades",
    price: "From ₹2,000",
    description: "Upgrade your look with HD makeup (+₹2K-₹8K) or flawless water-resistant Airbrush (+₹5K-₹10K).",
    icon: <Sparkles className="w-6 h-6 stroke-1" />,
  },
  {
    title: "Styling & Extras",
    price: "From ₹500",
    description: "Hairstyling (₹1K-₹5K), Saree Draping (₹500-₹3K), plus touch-up stays and outstation travel available.",
    icon: <Droplets className="w-6 h-6 stroke-1" />,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Services() {
  return (
    <Section id="services" bg="muted">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Bespoke Services</h2>
        <p className="text-muted-foreground text-lg font-light">
          Experience luxury makeup artistry tailored to your unique features and style.
          We use only premium products to ensure a flawless, long-lasting finish.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="group bg-background p-10 rounded-xl border border-secondary/50 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-500"
          >
            <div className="w-14 h-14 rounded-full bg-secondary/30 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
              {service.icon}
            </div>
            <h3 className="text-2xl font-serif mb-2">{service.title}</h3>
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              {service.price}
            </p>
            <p className="text-muted-foreground font-light leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
