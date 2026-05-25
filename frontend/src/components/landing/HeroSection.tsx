"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

/* ============================================================================
 *  Hero — 3-slide carousel with editorial typography.
 *  Restrained palette, serif display headlines, asymmetric grid, hairline rules.
 * ========================================================================== */

export default function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      duration: 55,
      align: "start",
      containScroll: "trimSnaps",
      watchDrag: false,
    },
    [
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
      }),
    ],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    const autoplay = emblaApi.plugins().autoplay;
    if (!autoplay) return;
    const root = emblaApi.rootNode();

    function onSelectionChange() {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
      const node = sel.anchorNode;
      if (node && root.contains(node)) autoplay!.stop();
    }

    document.addEventListener("selectionchange", onSelectionChange);
    return () =>
      document.removeEventListener("selectionchange", onSelectionChange);
  }, [emblaApi]);

  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi],
  );

  const slides = [SlideDriver, SlideMechanic, SlideTrust];

  return (
    <section className="relative w-full overflow-hidden bg-[#FBFAF6]">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((Slide, i) => (
            <SlideFrame key={i} active={selectedIndex === i}>
              <Slide />
            </SlideFrame>
          ))}
        </div>
      </div>

      {/* Pagination — hairline rule + thin marks, no chip */}
      <div className="pointer-events-none absolute bottom-6 left-0 right-0 z-30 flex justify-center">
        <div className="pointer-events-auto flex items-center gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="group flex items-center gap-2"
            >
              <span
                className={`font-serif text-[11px] tabular-nums transition-colors ${
                  selectedIndex === i
                    ? "text-gray-900"
                    : "text-gray-400 group-hover:text-gray-600"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={`h-px transition-all duration-500 ease-out ${
                  selectedIndex === i
                    ? "w-10 bg-gray-900"
                    : "w-5 bg-gray-400/60 group-hover:bg-gray-600"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function SlideFrame({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative min-h-[760px] min-w-0 flex-[0_0_100%] transition-opacity duration-700 md:min-h-[820px]"
      style={{ opacity: active ? 1 : 0.5 }}
      aria-hidden={!active}
    >
      {children}
    </div>
  );
}

/* ============================================================================
 *  Slide 1 — Driver. Split editorial: photo plate left, serif headline right.
 * ========================================================================== */

function SlideDriver() {
  return (
    <div className="relative h-full w-full bg-[#FBFAF6] text-gray-900">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-x-6 px-4 pb-20 pt-12 sm:px-6 md:pt-16 lg:gap-x-10 lg:px-8 lg:pb-24">
        {/* Photo plate */}
        <figure className="col-span-12 md:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100">
            <Image
              src="/images/stranded-driver.jpg"
              alt="A driver beside an open bonnet"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[30%_top]"
            />
          </div>
        </figure>

        {/* Editorial column */}
        <div className="col-span-12 mt-10 flex flex-col md:col-span-6 md:mt-0 md:pl-2 lg:pl-6">
          <Eyebrow>For drivers</Eyebrow>

          <h1 className="mt-6 font-serif text-[52px] leading-[0.95] tracking-[-0.02em] text-gray-950 sm:text-[68px] lg:text-[88px]">
            Never
            <br />
            <em className="italic text-brand-700">stranded,</em>
            <br />
            again.
          </h1>

          <p className="mt-7 max-w-md font-serif text-[18px] leading-[1.55] text-gray-700">
            A verified mechanic, two taps away. Built for the way you actually
            drive across Nairobi, Mombasa, Kisumu.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="group inline-flex items-center gap-3 bg-gray-950 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand-700"
            >
              I&apos;m a driver
              <Arrow />
            </Link>
            <Link
              href="/register/mechanic"
              className="inline-flex items-center gap-3 border border-gray-950 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-gray-950 transition-colors hover:bg-gray-950 hover:text-white"
            >
              I&apos;m a mechanic
            </Link>
          </div>

          {/* Stat rail */}
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-gray-900/15 pt-6">
            <Stat n="500+" label="Verified mechanics" />
            <Stat n="<15m" label="Median response" />
            <Stat n="4.9" label="Customer rating" />
          </dl>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 *  Slide 2 — Mechanic. Reversed split, big serif price headline.
 * ========================================================================== */

function SlideMechanic() {
  return (
    <div className="relative h-full w-full bg-[#FBFAF6] text-gray-900">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-x-6 px-4 pb-20 pt-12 sm:px-6 md:pt-16 lg:gap-x-10 lg:px-8 lg:pb-24">
        {/* Editorial column — left */}
        <div className="col-span-12 order-2 mt-10 flex flex-col md:col-span-6 md:order-1 md:mt-0 md:pr-2 lg:pr-6">
          <Eyebrow>For mechanics &amp; garages</Eyebrow>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-serif text-[88px] leading-none tracking-[-0.03em] text-gray-950 lg:text-[120px]">
              KES&nbsp;200
            </span>
          </div>
          <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gray-500">
            per week &middot; flat &middot; nothing else
          </span>

          <h2 className="mt-8 font-serif text-[34px] leading-[1.05] tracking-[-0.015em] text-gray-950 sm:text-[40px] lg:text-[52px]">
            No commission.
            <br />
            <em className="italic text-brand-700">Ever.</em>
          </h2>

          <p className="mt-6 max-w-md font-serif text-[18px] leading-[1.55] text-gray-700">
            Real customers nearby. Keep one hundred percent of every job. Build
            your reputation on a platform that doesn&apos;t take a cut.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/register/mechanic"
              className="group inline-flex items-center gap-3 bg-brand-700 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand-800"
            >
              Become a mechanic
              <Arrow />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center gap-3 border border-gray-950 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-gray-950 transition-colors hover:bg-gray-950 hover:text-white"
            >
              How it works
            </Link>
          </div>

          {/* Pillars as editorial mini-rail */}
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-gray-900/15 pt-6">
            <Stat n="0%" label="Commission" />
            <Stat n="Direct" label="Payout" />
            <Stat n="Anytime" label="Cancel" />
          </dl>
        </div>

        {/* Photo plate — right */}
        <figure className="col-span-12 order-1 md:col-span-6 md:order-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100">
            <Image
              src="/images/mechanic-hero.jpg"
              alt="A mechanic at work in a workshop"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[65%_center] md:object-center"
            />
          </div>
        </figure>
      </div>
    </div>
  );
}

/* ============================================================================
 *  Slide 3 — Trust. Centered editorial, comparison plates with rules.
 * ========================================================================== */

function SlideTrust() {
  return (
    <div className="relative h-full w-full bg-[#FBFAF6] text-gray-900">
      <div className="mx-auto max-w-5xl px-4 pb-20 pt-14 text-center sm:px-6 md:pt-20 lg:px-8 lg:pb-24">
        <Eyebrow center>Direct &middot; Transparent</Eyebrow>

        <h2 className="mx-auto mt-8 max-w-4xl font-serif text-[52px] leading-[0.95] tracking-[-0.02em] text-gray-950 sm:text-[72px] lg:text-[96px]">
          You pay the mechanic.
          <br />
          <em className="italic text-brand-700">Not us.</em>
        </h2>

        <p className="mx-auto mt-7 max-w-xl font-serif text-[18px] leading-[1.55] text-gray-700">
          Zero platform fees per job. Settle directly with your mechanic via
          M-Pesa or cash &mdash; the way it always worked, now organised.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/register"
            className="group inline-flex items-center gap-3 bg-gray-950 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand-700"
          >
            Find a mechanic
            <Arrow />
          </Link>
          <Link
            href="#pricing"
            className="inline-flex items-center gap-3 border border-gray-950 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-gray-950 transition-colors hover:bg-gray-950 hover:text-white"
          >
            See pricing
          </Link>
        </div>

        {/* Comparison plates — editorial, square corners, hairline rules */}
        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-px bg-gray-900/15 text-left md:grid-cols-2">
          <ComparePlate
            kicker="Other platforms"
            figure="25–30%"
            unit="commission per job"
            tone="muted"
            items={[
              "Hidden surcharges",
              "Money flows through them",
              "Mechanics pay to find work",
            ]}
          />
          <ComparePlate
            kicker="Mechanic"
            figure="0%"
            unit="commission. ever."
            tone="brand"
            items={[
              "What you see is what you pay",
              "M-Pesa or cash, straight to mechanic",
              "KES 200/wk flat platform fee",
            ]}
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 *  Shared editorial primitives
 * ========================================================================== */

function Eyebrow({
  children,
  center,
}: {
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gray-500 ${
        center ? "justify-center" : ""
      }`}
    >
      <span className="h-px w-8 bg-gray-900/40" />
      <span>{children}</span>
      <span className="h-px w-8 bg-gray-900/40" />
    </p>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <dt className="font-serif text-[28px] font-semibold tracking-[-0.01em] text-gray-950 lg:text-[34px]">
        {n}
      </dt>
      <dd className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">
        {label}
      </dd>
    </div>
  );
}

function ComparePlate({
  kicker,
  figure,
  unit,
  items,
  tone,
}: {
  kicker: string;
  figure: string;
  unit: string;
  items: string[];
  tone: "muted" | "brand";
}) {
  const isBrand = tone === "brand";
  return (
    <div className={`p-7 ${isBrand ? "bg-brand-700 text-white" : "bg-[#FBFAF6] text-gray-900"}`}>
      <p
        className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
          isBrand ? "text-white/70" : "text-gray-500"
        }`}
      >
        {kicker}
      </p>
      <div className="mt-4 flex items-baseline gap-3">
        <span
          className={`font-serif text-[56px] leading-none tracking-[-0.02em] ${
            isBrand ? "text-white" : "text-gray-400"
          }`}
        >
          {figure}
        </span>
      </div>
      <p
        className={`mt-2 text-[11px] uppercase tracking-[0.18em] ${
          isBrand ? "text-white/70" : "text-gray-500"
        }`}
      >
        {unit}
      </p>
      <ul
        className={`mt-6 space-y-2.5 border-t pt-5 text-[14px] leading-snug ${
          isBrand ? "border-white/20 text-white/90" : "border-gray-900/15 text-gray-600"
        }`}
      >
        {items.map((it) => (
          <li key={it} className="flex gap-3">
            <span className={isBrand ? "text-white/60" : "text-gray-400"}>&mdash;</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
      &rarr;
    </span>
  );
}
