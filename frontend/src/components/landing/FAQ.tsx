"use client";

import { useState } from "react";
import { AnimateIn } from "@/components/AnimateIn";

type Category = "Drivers" | "Mechanics" | "General";

interface FAQItem {
  question: string;
  answer: string;
  category: Category;
}

const categoryBadge: Record<Category, string> = {
  Drivers: "bg-brand-50 text-brand-700",
  Mechanics: "bg-amber-50 text-amber-700",
  General: "bg-blue-50 text-blue-700",
};

const faqs: FAQItem[] = [
  {
    category: "Drivers",
    question: "How does Mechanic work?",
    answer:
      "Simply open the app, browse nearby verified mechanics, select one based on ratings and specialization, and send a help request. Your chosen mechanic will accept and head to your location.",
  },
  {
    category: "Drivers",
    question: "Is Mechanic free for drivers?",
    answer:
      "Yes, Mechanic is completely free for drivers. You only pay your mechanic directly for the service rendered. No platform fees, no hidden charges.",
  },
  {
    category: "Drivers",
    question: "How fast can I get help?",
    answer:
      "Most drivers get a mechanic response within 15 minutes. Response times vary by location and time of day, but our network of mechanics across major cities ensures quick help.",
  },
  {
    category: "Drivers",
    question: "How do I know the mechanic is trustworthy?",
    answer:
      "Every mechanic on Mechanic is verified through background checks and skill assessments. You can view their ratings, reviews, and number of completed jobs before requesting help.",
  },
  {
    category: "Mechanics",
    question: "How do I join as a mechanic?",
    answer:
      "Sign up on the app, complete your profile with your specializations and car brand expertise, and subscribe to a plan. Once verified, you'll start receiving job requests from nearby drivers.",
  },
  {
    category: "Mechanics",
    question: "What does it cost to be on the platform?",
    answer:
      "We offer affordable weekly (200 KES) and monthly (600 KES) subscription plans. Your subscription keeps your profile visible to drivers in your area.",
  },
  {
    category: "Mechanics",
    question: "Can I set my own rates?",
    answer:
      "Absolutely. You negotiate pricing directly with the driver. Mechanic never sets or takes a cut of your service fees.",
  },
  {
    category: "General",
    question: "What cities is Mechanic available in?",
    answer:
      "We're currently live in 12 cities across Kenya, Nigeria, and South Africa, with plans to expand across the continent. Check the app for availability in your area.",
  },
  {
    category: "General",
    question: "What types of services are covered?",
    answer:
      "Our mechanics handle a wide range of issues including flat tires, battery problems, engine repairs, electrical faults, brake service, towing, and general maintenance.",
  },
  {
    category: "General",
    question: "How do I contact support?",
    answer:
      "You can reach our support team through the app's help section, via email at support@mechanic.africa, or through our social media channels. We typically respond within 2 hours.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex(openIndex === i ? null : i);
  }

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
        </AnimateIn>

        <div>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <AnimateIn key={i} delay={i * 50}>
                <div className="border-b border-gray-200">
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className="w-full flex justify-between items-center py-5 text-left hover:bg-gray-50/60 transition-colors"
                  >
                    <span className="font-medium text-gray-900 pr-4">
                      {faq.question}
                    </span>
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryBadge[faq.category]}`}
                      >
                        {faq.category}
                      </span>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`text-gray-400 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-200"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-gray-600">{faq.answer}</p>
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
