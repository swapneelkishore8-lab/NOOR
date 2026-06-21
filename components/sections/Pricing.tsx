"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    title: "Essential / Party Look",
    price: "₹2K - ₹15K",
    features: [
      "Basic & Premium Party Makeup",
      "Family Makeup (₹3K - ₹8K pp)",
      "Basic Hairstyling (from ₹1,000)",
      "Saree Draping (from ₹500)",
      "Ideal for guests & celebrations"
    ],
    highlight: false,
  },
  {
    title: "The Bridal Journey",
    price: "₹10K - ₹60K",
    features: [
      "Standard & Premium Bridal Looks",
      "Engagement (₹5K - ₹20K)",
      "Reception (₹8K - ₹25K)",
      "Makeup Trial (₹2K - ₹10K)",
      "Add HD (+₹2K) or Airbrush (+₹5K)"
    ],
    highlight: true,
  },
  {
    title: "Luxury & Editorial",
    price: "₹60K - ₹1.5L+",
    features: [
      "Celebrity Bridal & Luxury packages",
      "Photoshoot Makeup (₹5K - ₹30K)",
      "On-set assistance",
      "Custom creative looks",
      "Premium styling & touch-ups"
    ],
    highlight: false,
  }
];

export default function Pricing() {
  return (
    <Section id="pricing" bg="muted">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Investment</h2>
        <p className="text-muted-foreground text-lg font-light mb-4">
          Transparent pricing for premium services tailored to your needs.
        </p>
        <p className="text-sm italic text-muted-foreground">
          * Extra charges often apply for: Travel / outstation, Early morning bookings, Hair extensions, and Touch-up stays.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
        {pricingPlans.map((plan, index) => (
          <motion.div
            key={plan.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`bg-background rounded-2xl p-8 border ${
              plan.highlight 
                ? "border-primary shadow-2xl relative scale-100 md:scale-105 z-10" 
                : "border-secondary shadow-sm"
            }`}
          >
            {plan.highlight && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs uppercase tracking-widest font-semibold">
                Most Popular
              </div>
            )}
            <h3 className="text-2xl font-serif mb-4">{plan.title}</h3>
            <div className="mb-8">
              <span className="text-4xl font-serif text-foreground">{plan.price}</span>
              {plan.price !== "Custom" && <span className="text-muted-foreground ml-2">starting</span>}
            </div>
            
            <ul className="space-y-4 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="font-light">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
