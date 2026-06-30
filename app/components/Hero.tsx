"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const UP = "/wp-content/uploads/2024/09";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bgRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      // Background drifts slower than the page for a parallax feel.
      // Capped so the over-scaled image never reveals an edge.
      const offset = Math.min(window.scrollY * 0.45, 160);
      el.style.transform = `translate3d(0, ${offset}px, 0) scale(1.25)`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* Parallax background layer (over-scaled to hide edges while it drifts) */}
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10 will-change-transform"
        style={{ transform: "scale(1.25)" }}
      >
        <Image
          src={`${UP}/IMG_9625-scaled.jpg`}
          alt="Custom woodworking by C. Jackson Contractors"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Lighter overlay — a gradient keeps text legible without hiding the photo */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand/35 via-brand/30 to-brand/55" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start px-5 py-32 text-left text-white sm:px-8 [text-shadow:0_2px_18px_rgba(0,0,0,0.35)]">
        <Image
          src={`${UP}/CJacksonLogo.png`}
          alt="C. Jackson Contractors"
          width={600}
          height={354}
          priority
          className="mb-8 h-auto w-[45%] max-w-4xl object-contain drop-shadow-lg"
        />
        <p className="max-w-3xl text-lg leading-relaxed text-white sm:text-xl">
          With a keen eye for detail and a passion for woodworking, ensuring our
          custom projects not only meets your functional needs but also adds a
          touch of elegance to your living space. Whether you&apos;re envisioning
          a new kitchen, killer custom bar, a functional home office, or a
          complete home makeover, our expert contractors are here to bring your
          ideas to life.
        </p>
        <a
          href="#contact"
          className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-9 py-4 text-sm font-semibold uppercase tracking-wide text-brand shadow-lg transition hover:bg-mist"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}
