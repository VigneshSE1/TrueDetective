import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Logo, Wordmark } from "@/components/site/Logo";
import { SocialLinks } from "@/components/site/SocialLinks";
import { site, whatsappLink, legalDisclaimer } from "@/lib/site";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
  { label: "Matrimonial Investigation", to: "/matrimonial-investigation" },
  { label: "Areas We Serve", to: "/areas" },
  { label: "Detective in Coimbatore", to: "/detective-agency-coimbatore" },
  { label: "Detective in Madurai", to: "/detective-agency-madurai" },
  { label: "Blog", to: "/blog" },
  { label: "FAQs", to: "/faqs" },
  { label: "Privacy Policy", to: "/privacy" },
] as const;

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container-td grid gap-12 py-16 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo banner onDark className="size-20" />
            <Wordmark onDark className="text-2xl" />
          </div>
          <p className="mt-2 text-sm text-navy-foreground/60">{site.descriptor}</p>
          <p className="mt-6 max-w-xs text-lg text-navy-foreground/90">
            {site.tagline}
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
          {footerLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-navy-foreground/70 transition-colors hover:text-accent"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="space-y-3 text-sm text-navy-foreground/70">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-accent"
          >
            <WhatsAppIcon className="size-4 shrink-0" /> WhatsApp
          </a>
          <p className="flex items-center gap-2">
            <Phone className="size-4 shrink-0" /> {site.phoneDisplay}
          </p>
          <p className="flex items-center gap-2">
            <Mail className="size-4 shrink-0" /> {site.emailDisplay}
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" /> {site.addressDisplay}
          </p>
          <div className="pt-3">
            <p className="mb-3 font-display text-xs tracking-[0.2em] text-accent uppercase">
              Follow us
            </p>
            <SocialLinks onDark />
          </div>
        </div>
      </div>

      <div className="border-t border-navy-foreground/12">
        <div className="container-td flex flex-col gap-6 py-8">
          <p className="max-w-4xl text-xs leading-relaxed text-navy-foreground/50">
            {legalDisclaimer}
          </p>
          <p className="text-xs text-navy-foreground/50">
            © 2026 TRUE DETECTIVE. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
