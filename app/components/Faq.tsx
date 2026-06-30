"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What Type of Projects do you work on?",
    a: "We work on a wide range of projects, including custom cabinetry, home renovations, kitchen remodels, exterior upgrades, and new construction. Whether it's a small upgrade or a full-scale renovation, we bring expert craftsmanship to every job.",
  },
  {
    q: "What areas do you service?",
    a: "Our team services the Philadelphia area, and the surrounding counties.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto mt-10 max-w-3xl divide-y divide-black/10 overflow-hidden rounded-xl border border-black/10 bg-white">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg font-semibold text-brand">
                {item.q}
              </span>
              <span
                className={`shrink-0 text-2xl leading-none text-brand transition-transform ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-ink/80">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
