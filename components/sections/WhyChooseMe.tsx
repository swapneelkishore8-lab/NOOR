"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";

const stats = [
  { label: "Happy Clients", text: "Many" },
  { label: "Years of Experience", text: "One+" },
  { label: "Premium Brands", text: "Top" },
  { label: "Reviews", text: "Five-Star" },
];

export default function WhyChooseMe() {
  return (
    <Section id="why-choose-me" bg="dark" className="text-center">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif mb-16"
        >
          The Noor Difference
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center justify-center space-y-4"
            >
              <h3 className="text-4xl md:text-5xl font-serif text-primary">
                {stat.text}
              </h3>
              <p className="text-sm uppercase tracking-widest text-background/80 font-light">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
