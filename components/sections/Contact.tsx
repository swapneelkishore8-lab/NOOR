"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <Section id="contact" bg="default">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Let's Create Magic.</h2>
            <p className="text-lg text-muted-foreground font-light mb-12">
              Ready to book your session or have a question? Fill out the form or reach out directly through any of the channels below.
            </p>

            <div className="space-y-6 mb-12">
              <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h4 className="font-medium">WhatsApp</h4>
                  <p className="text-muted-foreground font-light">{siteConfig.phoneNumber}</p>
                </div>
              </a>
              
              <a href={`tel:${siteConfig.whatsappNumber}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-medium">Call Me</h4>
                  <p className="text-muted-foreground font-light">{siteConfig.phoneNumber}</p>
                </div>
              </a>

              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-medium">Email</h4>
                  <p className="text-muted-foreground font-light">{siteConfig.email}</p>
                </div>
              </a>

              <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </div>
                <div>
                  <h4 className="font-medium">Instagram</h4>
                  <p className="text-muted-foreground font-light">{siteConfig.instagram}</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-muted p-8 md:p-10 rounded-2xl"
          >
            <h3 className="text-2xl font-serif mb-8">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm uppercase tracking-widest text-muted-foreground">Name</label>
                  <input required type="text" id="name" className="w-full bg-transparent border-b border-foreground/20 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Jane Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm uppercase tracking-widest text-muted-foreground">Phone Number</label>
                  <input required type="tel" id="phone" className="w-full bg-transparent border-b border-foreground/20 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="+1 (234) 567-890" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="eventType" className="text-sm uppercase tracking-widest text-muted-foreground">Event Type</label>
                  <select required id="eventType" defaultValue="" className="w-full bg-transparent border-b border-foreground/20 py-3 focus:outline-none focus:border-primary transition-colors text-foreground">
                    <option value="" disabled>Select an event</option>
                    <option value="bridal">Bridal Makeup</option>
                    <option value="engagement">Engagement</option>
                    <option value="party">Party / Reception</option>
                    <option value="editorial">Editorial Shoot</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="date" className="text-sm uppercase tracking-widest text-muted-foreground">Event Date</label>
                  <input required type="date" id="date" className="w-full bg-transparent border-b border-foreground/20 py-3 focus:outline-none focus:border-primary transition-colors" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm uppercase tracking-widest text-muted-foreground">Message</label>
                <textarea required id="message" rows={4} className="w-full bg-transparent border-b border-foreground/20 py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell me more about your event..."></textarea>
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Sending..." : "Send Inquiry"}
              </Button>

              {isSuccess && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-600 text-center font-medium mt-4"
                >
                  Thank you! Your inquiry has been sent successfully. I will get back to you shortly.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
