"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  bg?: "default" | "muted" | "dark";
}

export function Section({ id, className, children, bg = "default" }: SectionProps) {
  const backgrounds = {
    default: "bg-background",
    muted: "bg-muted",
    dark: "bg-foreground text-background",
  };

  return (
    <section id={id} className={cn("py-24 md:py-32 overflow-hidden", backgrounds[bg], className)}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="container mx-auto px-6"
      >
        {children}
      </motion.div>
    </section>
  );
}
