"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import Image from "next/image";

const transformations = [
  {
    client: "Real Client",
    occasion: "Glamour Transformation",
    description: "A stunning transformation showcasing a flawless base, lifted features, and a glamorous evening look while preserving her natural beauty.",
    beforeImage: "/images/before.jpeg",
    afterImage: "/images/after.jpeg",
  }
];

export default function Transformations() {
  return (
    <Section id="transformations" bg="muted">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Transformations</h2>
        <p className="text-muted-foreground text-lg font-light">
          Witness the power of professional makeup artistry. Enhancing natural beauty, step by step.
        </p>
      </div>

      <div className="space-y-24">
        {transformations.map((item, index) => (
          <div 
            key={item.client}
            className={`flex flex-col gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
          >
            {/* Visuals */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-3/5 grid grid-cols-2 gap-4"
            >
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden group shadow-md">
                <Image src={item.beforeImage} alt="Before" fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-background/80 backdrop-blur px-3 py-1 text-xs uppercase tracking-widest rounded-full shadow">Before</div>
              </div>
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
                <Image src={item.afterImage} alt="After" fill className="object-cover" />
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 text-xs uppercase tracking-widest rounded-full shadow-lg">After</div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div 
              initial={{ opacity: 0, x: index % 2 !== 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full lg:w-2/5 flex flex-col justify-center px-4"
            >
              <h3 className="text-3xl font-serif mb-2">{item.client}'s Story</h3>
              <p className="text-primary text-sm uppercase tracking-widest mb-6 font-semibold">{item.occasion}</p>
              <p className="text-muted-foreground font-light leading-relaxed text-lg">
                "{item.description}"
              </p>
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  );
}
