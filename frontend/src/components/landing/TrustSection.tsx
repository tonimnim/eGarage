"use client";

import { AnimateIn } from "@/components/AnimateIn";

function ShieldCheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function WalletIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <path d="M16 14h.01" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

const items = [
  {
    num: "01",
    title: "Verified Mechanics",
    desc: "Background-checked and skill-tested before they reach you.",
    Icon: ShieldCheckIcon,
  },
  {
    num: "02",
    title: "Live GPS Tracking",
    desc: "Watch your mechanic approach in real time on the map.",
    Icon: MapPinIcon,
  },
  {
    num: "03",
    title: "Direct Payments",
    desc: "Pay your mechanic directly. No middleman fees, no surprises.",
    Icon: WalletIcon,
  },
  {
    num: "04",
    title: "Ratings & Reviews",
    desc: "Two-way ratings keep quality high and mechanics accountable.",
    Icon: StarIcon,
  },
];

export function TrustSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-brand-500 font-semibold text-sm uppercase tracking-wider">
              Trust &amp; Safety
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Built on layers of protection
            </h2>
          </div>
          <p className="text-gray-600 md:max-w-md md:text-right">
            Every mechanic is verified. Every job is tracked. Your safety is our
            foundation.
          </p>
        </div>

        {/* Grid card */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <AnimateIn key={item.num} delay={i * 100}>
              <div
                className={[
                  "p-6 hover:bg-brand-50/40 transition",
                  // Bottom borders: on mobile all except last, on sm top row, on lg none
                  i < 3 ? "border-b border-gray-200 lg:border-b-0" : "",
                  i === 3 ? "border-b border-gray-200 sm:border-b-0" : "",
                  // Right borders: on sm left column, on lg first 3
                  i % 2 === 0 ? "sm:border-r sm:border-gray-200" : "",
                  i < 3 ? "lg:border-r lg:border-gray-200" : "",
                  // Remove right border on item index 2 at sm (it's right column at sm)
                  i === 2 ? "sm:border-r-0 lg:border-r" : "",
                ].join(" ")}
              >
                <div className="text-brand-500 bg-brand-50 rounded-xl p-2.5 w-fit mb-4">
                  <item.Icon />
                </div>
                <p className="text-6xl font-bold text-gray-100 select-none leading-none mb-2">
                  {item.num}
                </p>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
