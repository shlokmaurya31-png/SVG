"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";
import { CursorTarget } from "@/components/cursor/cursor-target";
import { scrollToHash } from "@/components/providers/smooth-scroll-provider";
import { brand } from "@/lib/data";

type NavLink = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Projects",
    href: "/projects",
    dropdown: [
      { label: "All Projects", href: "/projects" },
      { label: "Commercial", href: "/projects?type=Commercial" },
      { label: "Residential", href: "/projects?type=Residential" },
      { label: "Mixed-Use", href: "/projects?type=Mixed-Use" },
      { label: "Industrial", href: "/projects?type=Industrial" },
    ],
  },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Media", href: "/media" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "border-b border-ink/10 bg-paper/70 backdrop-blur-xl" : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 lg:px-12">
          <Link
            href="/"
            className={cn(
              "font-heading text-lg font-medium tracking-[0.05em] transition-colors duration-500",
              scrolled ? "text-ink" : "text-paper"
            )}
          >
            SVG<span className="text-bronze">.</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.dropdown && setOpenDropdown(link.href)}
                onMouseLeave={() => link.dropdown && setOpenDropdown(null)}
              >
                <CursorTarget label="View" as="span">
                  <Link
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith("#")) {
                        e.preventDefault();
                        scrollToHash(link.href);
                      }
                    }}
                    className={cn(
                      "group relative flex items-center gap-1 py-2 text-[12px] font-medium uppercase tracking-[0.15em] transition-colors",
                      scrolled ? "text-ink/70 hover:text-ink" : "text-paper/80 hover:text-paper"
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        "pointer-events-none absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
                        scrolled ? "bg-ink" : "bg-paper"
                      )}
                    />
                    {isActive(link.href) && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className={cn("ml-1 size-1 rounded-full", scrolled ? "bg-bronze" : "bg-bronze")}
                      />
                    )}
                  </Link>
                </CursorTarget>

                <AnimatePresence>
                  {link.dropdown && openDropdown === link.href && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-1/2 top-full min-w-[200px] -translate-x-1/2 rounded-sm border border-ink/10 bg-paper/95 p-2 shadow-xl backdrop-blur-xl"
                    >
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block rounded-sm px-4 py-2.5 text-[12px] uppercase tracking-[0.12em] text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <a
              href={`tel:${brand.phone.replace(/\s|-/g, "")}`}
              className={cn(
                "hidden text-[12px] font-medium uppercase tracking-[0.15em] transition-colors md:block",
                scrolled ? "text-ink/70 hover:text-ink" : "text-paper/80 hover:text-paper"
              )}
            >
              {brand.phone}
            </a>
            <button
              onClick={() => setOpen(true)}
              className="flex flex-col gap-[5px] p-2 lg:hidden"
              aria-label="Open menu"
            >
              <span className={cn("h-px w-6 transition-colors", scrolled ? "bg-ink" : "bg-paper")} />
              <span className={cn("h-px w-6 transition-colors", scrolled ? "bg-ink" : "bg-paper")} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 py-8 text-paper lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-heading text-lg">SVG.</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 text-2xl">
                &times;
              </button>
            </div>
            <nav className="flex flex-col gap-5 overflow-y-auto">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => {
                      setOpen(false);
                      if (link.href.startsWith("#")) {
                        e.preventDefault();
                        scrollToHash(link.href);
                      }
                    }}
                    className={cn(
                      "font-heading text-4xl transition-colors",
                      isActive(link.href) ? "text-bronze" : "text-paper hover:text-paper/70"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="text-sm uppercase tracking-[0.15em] text-paper/60">{brand.phone}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
