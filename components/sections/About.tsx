"use client";

import { Section } from "@/components/ui/Section";
import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Section id="about" bg="default" className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative h-[600px] lg:h-[800px] w-full rounded-2xl overflow-hidden"
        >
          <Image
            src="/images/ayushya-arya.jpeg"
            alt="Ayushya Arya - Luxury Makeup Artist"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-foreground/10" />
        </motion.div>

        {/* Content Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          <span className="text-primary tracking-[0.2em] uppercase text-sm font-semibold mb-6 block">
            Meet Ayushya Arya
          </span>
          <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-8">
            Enhancing Your <br /> Natural Elegance.
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
            <p>
              With over 1+ years of experience in the luxury beauty industry, I believe that makeup should never mask who you are. Instead, it should elevate your natural beauty and confidence.
            </p>
            <p>
              My philosophy is rooted in creating timeless, sophisticated looks. I specialize in bridal, engagement, and party makeup, ensuring that whether you're walking down the aisle or attending a special event, you feel like the most beautiful version of yourself.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-secondary pt-12">
            <div>
              <h4 className="text-3xl font-serif text-foreground mb-2">1+</h4>
              <p className="text-sm uppercase tracking-widest text-muted-foreground">Years Experience</p>
            </div>
            <div>
              <h4 className="text-3xl font-serif text-foreground mb-2">Many</h4>
              <p className="text-sm uppercase tracking-widest text-muted-foreground">Happy Clients</p>
            </div>
          </div>

          <div className="mt-12">
            <h4 className="uppercase tracking-widest text-sm font-semibold mb-4">Premium Brands Used</h4>
            <div className="flex flex-wrap gap-4 text-muted-foreground font-serif italic">
              <span>Charlotte Tilbury</span> • <span>Tom Ford</span> • <span>Dior</span> • <span>Armani Beauty</span> • <span>NARS</span>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
