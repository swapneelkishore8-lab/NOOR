"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Jenkins",
    event: "Bridal Makeup",
    text: "Noor made me feel like the absolute best version of myself. The makeup lasted all night through tears and dancing. I've never felt more beautiful.",
  },
  {
    name: "Priya Sharma",
    event: "Engagement",
    text: "Her attention to detail is unmatched. She perfectly understood the soft glam look I wanted and executed it flawlessly. Highly recommended!",
  },
  {
    name: "Emily Chen",
    event: "Editorial Shoot",
    text: "Working with Noor on set was a dream. She is professional, incredibly talented, and brings a calm, positive energy to the room.",
  },
  {
    name: "Aisha Patel",
    event: "Reception",
    text: "I received compliments all night. The airbrush base was completely flawless and weightless. She truly is a master of her craft.",
  }
];

export default function Testimonials() {
  return (
    <Section id="testimonials" bg="default" className="overflow-hidden">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Kind Words</h2>
        <p className="text-muted-foreground text-lg font-light">
          What my beautiful clients have to say about their experience.
        </p>
      </div>

      <div className="relative w-full overflow-hidden py-10">
        {/* Gradient Masks */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30,
          }}
          className="flex gap-8 w-max"
        >
          {/* Double the array for seamless infinite scroll */}
          {[...testimonials, ...testimonials].map((t, i) => (
            <div 
              key={i} 
              className="w-[350px] md:w-[450px] shrink-0 bg-muted p-8 md:p-10 rounded-2xl border border-secondary/30"
            >
              <Quote className="text-primary/40 w-10 h-10 mb-6" />
              <p className="text-lg text-foreground font-light italic mb-8 leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center font-serif text-xl text-primary">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{t.name}</h4>
                  <p className="text-sm text-muted-foreground uppercase tracking-widest">{t.event}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
