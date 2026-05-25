"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ChevronRight,
  Mic,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { tapHaptic } from "@/lib/haptic";
import { MOCK_MECHS, SERVICE_CATEGORIES, type Mech } from "./_mocks";

export default function DashboardHome() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sosOpen, setSosOpen] = useState(false);

  // Tiny placeholder load so the skeletons get a moment to shine.
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(
    () => filter(MOCK_MECHS, query, activeCategory),
    [query, activeCategory],
  );

  const closestOnline = useMemo(
    () =>
      [...MOCK_MECHS]
        .filter((m) => m.isOnline)
        .sort((a, b) => a.distanceKm - b.distanceKm)
        .slice(0, 3),
    [],
  );

  return (
    <div className="relative mx-auto max-w-3xl space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          placeholder="Search by name, garage, area..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-12 rounded-2xl border-gray-200 bg-white pl-11 pr-12 text-base shadow-sm focus-visible:border-brand-500 focus-visible:ring-brand-500/20"
        />
        <button
          type="button"
          aria-label="Voice search"
          onClick={() => tapHaptic()}
          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 active:scale-95"
        >
          <Mic className="h-4 w-4" />
        </button>
      </div>

      {/* Category filter chips with right-edge fade cue */}
      <div className="relative">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ChipButton
            active={activeCategory === null}
            onClick={() => {
              tapHaptic();
              setActiveCategory(null);
            }}
          >
            All
          </ChipButton>
          {SERVICE_CATEGORIES.map((cat) => (
            <ChipButton
              key={cat}
              active={activeCategory === cat}
              onClick={() => {
                tapHaptic();
                setActiveCategory(activeCategory === cat ? null : cat);
              }}
            >
              {cat}
            </ChipButton>
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-gray-50 to-transparent"
          aria-hidden
        />
      </div>

      {/* Mechanics list */}
      <div className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-base font-semibold text-gray-900">
            Mechanics near you
          </h2>
          {!isLoading ? (
            <span className="text-xs text-gray-500">
              {filtered.length} found
            </span>
          ) : null}
        </div>

        {isLoading ? (
          <MechListShell>
            {Array.from({ length: 4 }).map((_, i) => (
              <li key={i}>
                <MechRowSkeleton />
              </li>
            ))}
          </MechListShell>
        ) : filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <MechListShell>
            {filtered.map((mech) => (
              <li key={mech.id}>
                <MechRow mech={mech} />
              </li>
            ))}
          </MechListShell>
        )}
      </div>

      {/* SOS FAB — sticky to the bottom-right of the scroll viewport */}
      <div className="pointer-events-none sticky bottom-4 z-20 flex justify-end">
        <Button
          type="button"
          size="lg"
          onClick={() => {
            tapHaptic(15);
            setSosOpen(true);
          }}
          className="pointer-events-auto h-14 gap-2 rounded-full bg-rose-600 px-5 text-base font-semibold text-white shadow-2xl shadow-rose-600/40 hover:bg-rose-500 active:scale-95"
        >
          <Zap className="h-5 w-5 fill-white" />
          Need help now
        </Button>
      </div>

      <SosSheet
        open={sosOpen}
        onOpenChange={setSosOpen}
        mechs={closestOnline}
      />
    </div>
  );
}

/** Flat list sitting directly on the page background — Twitter-feed style. */
function MechListShell({ children }: { children: React.ReactNode }) {
  return (
    <ul className="-mx-4 divide-y divide-gray-200 sm:-mx-6 lg:-mx-8">
      {children}
    </ul>
  );
}

function MechRow({ mech }: { mech: Mech }) {
  const visibleSpecialties = mech.specialties.slice(0, 2);
  const remaining = mech.specialties.length - visibleSpecialties.length;
  const specialtiesText = [
    mech.type === "garage" ? "Garage" : "Individual",
    ...visibleSpecialties,
    ...(remaining > 0 ? [`+${remaining} more`] : []),
  ].join(" · ");

  return (
    <Link
      href={`/dashboard/mechs/${mech.id}`}
      onClick={() => tapHaptic()}
      className="flex items-center gap-3 px-4 py-3.5 outline-none transition-colors hover:bg-gray-50 active:bg-gray-100 focus-visible:bg-gray-50 sm:gap-4 sm:px-5"
    >
      <div className="relative shrink-0">
        <Avatar className="h-11 w-11">
          <AvatarFallback className="bg-brand-100 text-sm font-semibold text-brand-700">
            {mech.initials}
          </AvatarFallback>
        </Avatar>
        <span
          className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white ${
            mech.isOnline ? "bg-emerald-500" : "bg-gray-300"
          }`}
          aria-label={mech.isOnline ? "Available now" : "Offline"}
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-[15px] font-semibold text-gray-900">
            {mech.name}
          </span>
          {mech.isVerified ? (
            <ShieldCheck
              className="h-3.5 w-3.5 shrink-0 text-brand-500"
              aria-label="Verified"
            />
          ) : null}
        </div>

        <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[13px] leading-tight">
          <span className="flex items-center gap-0.5 font-medium text-gray-900">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {mech.rating.toFixed(1)}
          </span>
          <span className="text-gray-300">·</span>
          <span
            className={
              mech.isOnline ? "font-medium text-emerald-700" : "text-gray-500"
            }
          >
            {mech.isOnline
              ? `Replies ~${mech.responseMinutes}m`
              : "Offline"}
          </span>
          <span className="text-gray-300">·</span>
          <span className="text-gray-600">{mech.distanceKm.toFixed(1)} km</span>
        </div>

        <p className="mt-0.5 truncate text-[12px] text-gray-500">
          {specialtiesText}
        </p>
      </div>

      <ChevronRight className="h-4 w-4 shrink-0 text-gray-300" />
    </Link>
  );
}

function MechRowSkeleton() {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-5">
      <Skeleton className="h-11 w-11 shrink-0 rounded-full" />
      <div className="flex-1 space-y-1.5">
        <Skeleton className="h-3.5 w-2/5" />
        <Skeleton className="h-3 w-3/5" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <Skeleton className="h-4 w-4 shrink-0" />
    </div>
  );
}

function ChipButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      type="button"
      variant={active ? "default" : "outline"}
      size="sm"
      onClick={onClick}
      className={`shrink-0 rounded-full transition-transform active:scale-95 ${
        active
          ? "bg-brand-500 text-white hover:bg-brand-600"
          : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
      }`}
    >
      {children}
    </Button>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      <p className="mt-4 text-sm font-medium text-gray-900">
        No mechanics match your filters
      </p>
      <p className="mt-1 text-xs text-gray-500">
        Try a different keyword or remove the category filter.
      </p>
    </div>
  );
}

function SosSheet({
  open,
  onOpenChange,
  mechs,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  mechs: Mech[];
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="rounded-t-3xl border-t-0 px-0 pb-0"
      >
        <SheetHeader className="px-6">
          <SheetTitle className="flex items-center gap-2 text-xl">
            <Zap className="h-5 w-5 fill-rose-600 text-rose-600" />
            Need help right now?
          </SheetTitle>
          <SheetDescription>
            Tap to call any mechanic directly. They&apos;re online and within 5 km.
          </SheetDescription>
        </SheetHeader>

        <ul className="divide-y divide-gray-200">
          {mechs.map((mech) => (
            <li key={mech.id}>
              <div className="flex items-center gap-3 px-4 py-3">
                <Avatar className="h-11 w-11 shrink-0">
                  <AvatarFallback className="bg-brand-100 text-sm font-semibold text-brand-700">
                    {mech.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-[15px] font-semibold text-gray-900">
                      {mech.name}
                    </span>
                    {mech.isVerified ? (
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-500" />
                    ) : null}
                  </div>
                  <div className="flex items-center gap-1.5 text-[12px] leading-tight text-gray-500">
                    <span>{mech.distanceKm.toFixed(1)} km</span>
                    <span className="text-gray-300">·</span>
                    <span>~{mech.etaMinutes} min away</span>
                  </div>
                </div>
                <Button
                  asChild
                  size="sm"
                  className="bg-rose-600 hover:bg-rose-500 active:scale-95"
                  onClick={() => tapHaptic(15)}
                >
                  <a href={`tel:${mech.phone}`}>
                    <Phone className="h-4 w-4" />
                    Call
                  </a>
                </Button>
              </div>
            </li>
          ))}
        </ul>

        <SheetFooter
          className="border-t border-gray-200 bg-gray-50 px-6 py-4"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)" }}
        >
          <p className="text-center text-[11px] text-gray-500">
            Calling connects you directly. Mechanic is told you used SOS.
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function filter(mechs: Mech[], query: string, category: string | null): Mech[] {
  const q = query.trim().toLowerCase();
  return mechs.filter((m) => {
    if (
      q &&
      !m.name.toLowerCase().includes(q) &&
      !m.area.toLowerCase().includes(q) &&
      !m.specialties.some((s) => s.toLowerCase().includes(q))
    ) {
      return false;
    }
    if (category && !m.specialties.includes(category)) return false;
    return true;
  });
}
