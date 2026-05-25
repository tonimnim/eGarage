"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown, MapPin } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";
import { tapHaptic } from "@/lib/haptic";

export type NavLink = {
  label: string;
  shortLabel?: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type BrandColor = "brand" | "orange" | "red";

const TOKENS: Record<
  BrandColor,
  {
    text: string;
    bgSoft: string;
    textSoft: string;
    avatar: string;
    indicator: string;
  }
> = {
  brand: {
    text: "text-brand-600",
    bgSoft: "bg-brand-50",
    textSoft: "text-brand-700",
    avatar: "bg-brand-600",
    indicator: "bg-brand-500",
  },
  orange: {
    text: "text-orange-600",
    bgSoft: "bg-orange-50",
    textSoft: "text-orange-700",
    avatar: "bg-orange-600",
    indicator: "bg-orange-500",
  },
  red: {
    text: "text-red-600",
    bgSoft: "bg-red-50",
    textSoft: "text-red-700",
    avatar: "bg-red-600",
    indicator: "bg-red-500",
  },
};

type Props = {
  brandName: string;
  brandColor: BrandColor;
  navLinks: NavLink[];
  bottomNavLinks?: NavLink[];
  /** Profile route the avatar links to. */
  profileHref?: string;
  /** Show the location pill in the top bar. */
  showLocation?: boolean;
  /** Show the notification bell. */
  showNotifications?: boolean;
  /** Mocked location label until we wire geolocation. */
  locationLabel?: string;
  /** Optional content rendered above the bottom nav (e.g. an FAB). */
  fab?: React.ReactNode;
  children: React.ReactNode;
};

export default function AppShell({
  brandName,
  brandColor,
  navLinks,
  bottomNavLinks,
  profileHref = "/dashboard/profile",
  showLocation = false,
  showNotifications = false,
  locationLabel = "Westlands",
  fab,
  children,
}: Props) {
  const { user } = useAuth();
  const pathname = usePathname();
  const tokens = TOKENS[brandColor];
  const bottom = (bottomNavLinks ?? navLinks).slice(0, 5);

  if (!user) return null;

  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-gray-50">
      {/* Top bar */}
      <header
        className="shrink-0 border-b border-gray-200 bg-white/90 backdrop-blur-md"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="flex h-14 items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href={navLinks[0].href}
            className={`shrink-0 text-lg font-semibold tracking-tight ${tokens.text}`}
          >
            {brandName}
          </Link>

          {showLocation ? <LocationPill label={locationLabel} /> : null}

          <div className="ml-auto flex items-center gap-1.5">
            {showNotifications ? (
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => tapHaptic()}
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100 active:scale-95"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
              </button>
            ) : null}

            <Link
              href={profileHref}
              aria-label="Your profile"
              onClick={() => tapHaptic()}
              className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white shadow-sm transition-transform active:scale-95 ${tokens.avatar}`}
            >
              {user.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatar}
                  alt=""
                  className="h-9 w-9 rounded-full object-cover"
                />
              ) : (
                initials
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Middle row */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar — desktop browser only */}
        <aside className="hidden w-64 shrink-0 overflow-y-auto border-r border-gray-200 bg-white browser-desktop:block">
          <nav className="px-4 py-6">
            <ul className="space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? `${tokens.bgSoft} ${tokens.textSoft}`
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <link.icon className="h-5 w-5" />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Scrollable main + optional FAB stacked over it */}
        <div className="relative flex flex-1 overflow-hidden">
          <main className="flex-1 overflow-y-auto overscroll-contain">
            <div className="p-4 sm:p-6 lg:p-8">{children}</div>
          </main>
          {fab ? (
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end p-4 browser-desktop:p-6"
              style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)" }}
            >
              <div className="pointer-events-auto">{fab}</div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Bottom nav */}
      <nav
        className="shrink-0 border-t border-gray-200 bg-white browser-desktop:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <ul className="flex">
          {bottom.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <li key={link.href} className="flex-1">
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => tapHaptic()}
                  className={`relative flex h-16 flex-col items-center justify-center gap-1 transition-colors active:scale-[0.97] ${
                    isActive ? tokens.text : "text-gray-500 active:text-gray-900"
                  }`}
                >
                  {isActive ? (
                    <span
                      className={`absolute top-0 h-[3px] w-10 rounded-b-full ${tokens.indicator}`}
                    />
                  ) : null}
                  <Icon className="h-[22px] w-[22px]" />
                  <span className="text-[10px] font-medium leading-none">
                    {link.shortLabel ?? link.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

function LocationPill({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => tapHaptic()}
      className="flex min-w-0 items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm shadow-sm transition-colors hover:bg-gray-50 active:scale-[0.97]"
      aria-label="Change your location"
    >
      <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-600" />
      <span className="min-w-0 truncate font-medium text-gray-900">{label}</span>
      <Badge
        variant="secondary"
        className="hidden bg-gray-100 text-[10px] font-medium text-gray-600 sm:inline-flex"
      >
        5km
      </Badge>
      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-gray-400" />
    </button>
  );
}
