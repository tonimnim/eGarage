"use client";

import { AnimateIn } from "@/components/AnimateIn";

const stats = [
  { value: "500+", label: "Verified Mechanics" },
  { value: "12", label: "Cities" },
  { value: "10,000+", label: "Jobs Resolved" },
  { value: "< 15 min", label: "Avg Response Time" },
];

export function StatsSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <AnimateIn key={stat.label} delay={i * 100}>
              <p className="text-3xl md:text-5xl font-bold text-brand-500">
                {stat.value}
              </p>
              <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
