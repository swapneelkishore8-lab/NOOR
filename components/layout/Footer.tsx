import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="space-y-4">
            <h3 className="text-3xl font-serif tracking-widest mb-6">NOOR.</h3>
            <p className="text-muted-foreground max-w-sm mx-auto md:mx-0">
              Luxury makeup artist specializing in bridal, engagement, and editorial transformations.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg uppercase tracking-widest mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</Link>
              <Link href="#portfolio" className="text-muted-foreground hover:text-primary transition-colors">Portfolio</Link>
              <Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</Link>
              <Link href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">Pricing</Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg uppercase tracking-widest mb-6">Connect</h4>
            <div className="flex flex-col gap-3 items-center md:items-start">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail size={18} /> {siteConfig.email}
              </a>
              <a href={`tel:${siteConfig.whatsappNumber}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Phone size={18} /> {siteConfig.phoneNumber}
              </a>
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg> {siteConfig.instagram}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/20 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} NOOR Beauty. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
