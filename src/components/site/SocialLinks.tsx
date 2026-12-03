import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import type { LucideIcon } from "lucide-react";
import { socialProfiles, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type IconComponent = LucideIcon | typeof WhatsAppIcon;

const platforms: { key: keyof typeof socialProfiles; label: string; icon: IconComponent }[] = [
  { key: "instagram", label: "Instagram", icon: Instagram },
  { key: "facebook", label: "Facebook", icon: Facebook },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin },
  { key: "youtube", label: "YouTube", icon: Youtube },
  { key: "x", label: "X (Twitter)", icon: Twitter },
];

/** Round social icons. Only profiles with a URL in lib/site.ts are shown, plus WhatsApp. */
export function SocialLinks({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  const items = [
    { label: "WhatsApp", href: whatsappLink, icon: WhatsAppIcon as IconComponent },
    ...platforms
      .filter((p) => socialProfiles[p.key])
      .map((p) => ({ label: p.label, href: socialProfiles[p.key], icon: p.icon })),
  ];

  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      {items.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={cn(
              "flex size-10 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-accent-foreground",
              onDark
                ? "border-navy-foreground/25 text-navy-foreground/80"
                : "border-border text-foreground",
            )}
          >
            <Icon className="size-[1.15rem]" strokeWidth={1.7} />
          </a>
        </li>
      ))}
    </ul>
  );
}
