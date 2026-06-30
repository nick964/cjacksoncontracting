"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FacebookIcon, InstagramIcon } from "./icons";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const INSTAGRAM = "https://www.instagram.com/cjackson_contractors/";
const FACEBOOK = "https://www.facebook.com/C.JacksonContractors/";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Solid (white) when the page is scrolled or the mobile menu is open;
  // otherwise the bar is see-through over the hero.
  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-white/95 shadow-md backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" className="flex shrink-0 items-center" aria-label="C. Jackson Contractors home">
          <Image
            src="/wp-content/uploads/2024/09/cropped-CJacksonLogo.png"
            alt="C. Jackson Contractors logo"
            width={170}
            height={56}
            priority
            className={`h-12 w-auto object-contain transition ${
              solid ? "" : "brightness-0 invert drop-shadow-md"
            }`}
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                solid
                  ? "text-ink hover:text-brand"
                  : "text-white drop-shadow-md hover:text-white/70"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <SocialLinks solid={solid} />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors lg:hidden ${
            solid ? "text-brand" : "text-white drop-shadow-md"
          }`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-transform ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-0.5 w-6 bg-current transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-transform ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-black/5 bg-white lg:hidden ${
          open ? "max-h-96" : "max-h-0"
        } transition-[max-height] duration-300`}
      >
        <nav className="flex flex-col px-5 py-2">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-black/5 py-3 text-sm font-semibold uppercase tracking-wide text-ink last:border-0 hover:text-brand"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-3 py-4">
            <SocialLinks solid />
          </div>
        </nav>
      </div>
    </header>
  );
}

function SocialLinks({ solid }: { solid: boolean }) {
  const cls = `inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
    solid
      ? "border-brand/20 text-brand hover:bg-brand hover:text-white"
      : "border-white/40 text-white drop-shadow-md hover:bg-white hover:text-brand"
  }`;
  return (
    <>
      <a
        href={INSTAGRAM}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className={cls}
      >
        <InstagramIcon className="h-5 w-5" />
      </a>
      <a
        href={FACEBOOK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className={cls}
      >
        <FacebookIcon className="h-5 w-5" />
      </a>
    </>
  );
}
