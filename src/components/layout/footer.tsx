"use client";

import { useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { CursorTarget } from "@/components/cursor/cursor-target";
import { scrollToHash } from "@/components/providers/smooth-scroll-provider";
import { brand } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "@/components/ui/social-icons";

const COLUMNS = [
  {
    title: "Navigate",
    links: [
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Services", href: "/services" },
      { label: "Our Process", href: "/process" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Media", href: "/media" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: brand.email, href: `mailto:${brand.email}` },
    ],
  },
];

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedinIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "YouTube", href: "https://youtube.com", Icon: YoutubeIcon },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-ink px-6 pb-10 pt-28 text-paper lg:px-12 lg:pt-40">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]" aria-hidden>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      <div className="relative mx-auto max-w-[1600px]">
        <Reveal>
          <div className="mb-16 h-px w-full origin-left bg-paper/15" />
        </Reveal>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
          <Reveal>
            <p className="max-w-md font-heading text-2xl font-light leading-snug text-paper/90 md:text-3xl">
              {brand.tagline}
            </p>
          </Reveal>

          {COLUMNS.map((col) => (
            <Reveal key={col.title} delay={0.1}>
              <div>
                <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-paper/40">
                  {col.title}
                </p>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <CursorTarget label="Open" as="span">
                        <Link
                          href={link.href}
                          onClick={(e) => {
                            if (link.href.startsWith("#")) {
                              e.preventDefault();
                              scrollToHash(link.href);
                            }
                          }}
                          className="text-sm text-paper/70 transition-colors hover:text-paper"
                        >
                          {link.label}
                        </Link>
                      </CursorTarget>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <div>
              <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-paper/40">
                Stay Informed
              </p>
              {subscribed ? (
                <p className="text-sm text-paper/80">You&rsquo;re on the list. Thank you.</p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.includes("@")) setSubscribed(true);
                  }}
                  className="flex items-center gap-3 border-b border-paper/25 pb-3 transition-colors focus-within:border-paper"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent text-sm text-paper placeholder:text-paper/40 outline-none"
                  />
                  <button type="submit" aria-label="Subscribe" className="shrink-0 text-paper/70 hover:text-paper">
                    <ArrowRight className="size-4" />
                  </button>
                </form>
              )}

              <div className="mt-8 flex items-center gap-4">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <CursorTarget key={label} label="Open" as="span">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-9 items-center justify-center rounded-full border border-paper/20 text-paper/70 transition-colors hover:border-paper hover:text-paper"
                    >
                      <Icon className="size-4" />
                    </a>
                  </CursorTarget>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-24 select-none">
          <svg viewBox="0 0 1200 220" className="w-full" aria-hidden>
            <text
              x="0"
              y="190"
              fontFamily="var(--font-display)"
              fontSize="220"
              fontWeight="500"
              fill="none"
              stroke="var(--paper)"
              strokeOpacity="0.35"
              strokeWidth="1"
            >
              SVG REALTY
            </text>
          </svg>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-8 text-[11px] uppercase tracking-[0.15em] text-paper/40 md:flex-row md:items-center">
          <span>&copy; {new Date().getFullYear()} {brand.fullName}. All rights reserved.</span>
          <span>{brand.motto}</span>
        </div>
      </div>
    </footer>
  );
}
