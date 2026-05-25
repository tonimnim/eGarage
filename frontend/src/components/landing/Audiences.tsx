import Link from "next/link";
import { AnimateIn } from "@/components/AnimateIn";

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0 text-brand-500"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

const audiences = [
  {
    id: "drivers",
    title: "For Drivers",
    cta: "Get Started as a Driver",
    href: "/register",
    features: [
      "Find verified mechanics nearby",
      "Transparent pricing upfront",
      "Real-time GPS tracking",
      "Pay your mechanic directly",
    ],
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-brand-600"
      >
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    id: "mechanics",
    title: "For Mechanics",
    cta: "Join as a Mechanic",
    href: "/register/mechanic",
    features: [
      "Receive job requests instantly",
      "Set your own rates",
      "Get paid directly by drivers",
      "Build reputation with verified reviews",
    ],
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-brand-600"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    id: "fleet",
    title: "For Fleet Managers",
    cta: "Manage Your Fleet",
    href: "/register",
    features: [
      "Fleet vehicle dashboard",
      "Priority mechanic matching",
      "Consolidated billing",
      "Dedicated account manager",
    ],
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-brand-600"
      >
        <path d="M1 14l4-6h8l4 6" />
        <path d="M17 14h4v4H3v-4h14z" />
        <circle cx="6.5" cy="18" r="2" />
        <circle cx="17.5" cy="18" r="2" />
        <path d="M8.5 18h9" />
        <path d="M1 14h16" />
      </svg>
    ),
  },
];

export default function Audiences() {
  return (
    <section id="drivers" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Built for Everyone on the Road
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {audiences.map((audience, i) => (
            <AnimateIn key={audience.id} delay={i * 150}>
              <div
                id={i > 0 ? audience.id : undefined}
                className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center rounded-xl bg-brand-100 p-3">
                  {audience.icon}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-gray-900">
                  {audience.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {audience.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckIcon />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={audience.href}
                  className="mt-6 inline-flex items-center text-brand-600 font-medium hover:text-brand-700"
                >
                  {audience.cta}
                  <span className="ml-1">&rarr;</span>
                </Link>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
