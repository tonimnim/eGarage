import { AnimateIn } from "@/components/AnimateIn";

const steps = [
  {
    step: "01",
    title: "Request Help",
    desc: "Drop a pin or describe your issue. Share your location and what's wrong with your vehicle.",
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
    step: "02",
    title: "Get Matched",
    desc: "Review profiles, ratings, and transparent pricing. Choose the right mechanic for your needs.",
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
    step: "03",
    title: "Back on the Road",
    desc: "Track your mechanic in real time. Get your vehicle fixed and rate the experience.",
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
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-brand-50/50 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-brand-500 font-semibold text-sm uppercase tracking-wider">
            How It Works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Three simple steps to get back on the road.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, i) => (
            <AnimateIn key={item.step} delay={i * 150}>
              <div className="bg-white rounded-2xl p-6 md:p-8">
                <div className="inline-flex items-center justify-center rounded-xl bg-brand-100 p-3">
                  {item.icon}
                </div>
                <p className="mt-4 text-sm font-bold text-brand-500">
                  {item.step}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-gray-600">{item.desc}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
