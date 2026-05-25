"use client";

import { AnimateIn } from "@/components/AnimateIn";

const testimonials = [
  {
    name: "Adebayo Ogunlade",
    initials: "AO",
    role: "Driver",
    location: "Lagos",
    quote:
      "My tire blew out on Third Mainland Bridge at 11pm. Within 8 minutes, a verified mechanic was on his way. I've never felt safer.",
  },
  {
    name: "Samuel Kariuki",
    initials: "SK",
    role: "Mechanic",
    location: "Nairobi",
    quote:
      "Since joining Mechanic, I've doubled my customer base. The platform brings quality jobs straight to my phone.",
  },
  {
    name: "Naledi Dlamini",
    initials: "ND",
    role: "Fleet Manager",
    location: "Johannesburg",
    quote:
      "We manage 45 vehicles. Mechanic cut our breakdown downtime by 60%. The fleet dashboard is a game-changer.",
  },
  {
    name: "Chisom Eze",
    initials: "CE",
    role: "Driver",
    location: "Lagos",
    quote:
      "I thought I needed a new alternator. The mechanic diagnosed it as a loose belt in 10 minutes. Honest, transparent service.",
  },
  {
    name: "Thabo Mokoena",
    initials: "TM",
    role: "Mechanic",
    location: "Pretoria",
    quote:
      "The subscription model works. I pay a small weekly fee and get access to drivers who actually need help. No wasted time.",
  },
  {
    name: "Amina Wanjiku",
    initials: "AW",
    role: "Driver",
    location: "Nairobi",
    quote:
      "Broke down on Thika Road with my kids in the car. Mechanic had someone to us in 12 minutes. Can't recommend enough.",
  },
] as const;

const roleBadgeClasses: Record<string, string> = {
  Driver: "bg-brand-50 text-brand-700",
  Mechanic: "bg-amber-50 text-amber-700",
  "Fleet Manager": "bg-blue-50 text-blue-700",
};

function StarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <path
        fillRule="evenodd"
        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-3 w-3"
    >
      <path
        fillRule="evenodd"
        d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433a19.695 19.695 0 002.683-2.006c1.9-1.7 3.945-4.294 3.945-7.843a7.5 7.5 0 00-15 0c0 3.549 2.045 6.143 3.945 7.843a19.695 19.695 0 002.683 2.006 12.154 12.154 0 001.038.573l.018.008.006.003zM10 11.25a2.75 2.75 0 100-5.5 2.75 2.75 0 000 5.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-4 text-center text-3xl font-bold text-gray-900 md:text-4xl">
          Loved by Drivers &amp; Mechanics
        </h2>
        <p className="mb-12 text-center text-gray-600">
          Real stories from real people across Africa.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => {
            const colIndex = i % 3;
            const staggerDelay = colIndex * 100;

            return (
              <AnimateIn key={t.name} delay={staggerDelay}>
                <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6">
                  {/* Left accent bar */}
                  <div className="absolute bottom-6 left-0 top-6 w-1 rounded-r bg-brand-500" />

                  {/* Quote icon */}
                  <div className="font-serif text-4xl text-brand-500/20">
                    &ldquo;
                  </div>

                  {/* Stars */}
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <StarIcon key={si} />
                    ))}
                  </div>

                  {/* Quote text */}
                  <p className="mt-3 text-gray-700">{t.quote}</p>

                  {/* Divider */}
                  <div className="mt-4 border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-3">
                      {/* Avatar */}
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-sm font-bold text-white">
                        {t.initials}
                      </div>

                      {/* Info */}
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-gray-900">
                          {t.name}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-medium ${roleBadgeClasses[t.role]}`}
                          >
                            {t.role}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-gray-500">
                            <MapPinIcon />
                            {t.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
