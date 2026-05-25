import Link from "next/link";
import { AnimateIn } from "@/components/AnimateIn";

export default function CTASection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 rounded-3xl p-12 md:p-16 text-center max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to never be stranded again?
            </h2>
            <p className="text-brand-200 mt-4 text-lg">
              Join thousands of drivers and mechanics already using Mechanic
              across Africa.
            </p>
            <div className="flex justify-center gap-4 mt-8">
              <Link
                href="/register"
                className="bg-white text-brand-900 hover:bg-gray-100 rounded-full px-6 py-3 font-medium transition-colors"
              >
                I&apos;m a Driver
              </Link>
              <Link
                href="/register/mechanic"
                className="border-2 border-white text-white hover:bg-white/10 rounded-full px-6 py-3 font-medium transition-colors"
              >
                I&apos;m a Mechanic
              </Link>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
