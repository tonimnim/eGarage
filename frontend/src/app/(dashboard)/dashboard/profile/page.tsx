"use client";

import {
  BadgeCheck,
  Bell,
  Car,
  ChevronRight,
  HelpCircle,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Shield,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { tapHaptic } from "@/lib/haptic";
import { useAuth } from "@/lib/auth";
import { MOCK_VEHICLES } from "../_mocks";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) return null;

  async function handleLogout() {
    tapHaptic(15);
    await logout();
    router.replace("/login");
  }

  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-2xl pb-4">
      {/* Identity */}
      <header className="flex items-center gap-4">
        <Avatar className="h-16 w-16 ring-2 ring-white shadow-sm">
          <AvatarFallback className="bg-gradient-to-br from-brand-100 to-brand-200 text-xl font-bold text-brand-700">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[22px] font-bold tracking-[-0.02em] text-gray-900">
            {user.name}
          </h1>
          <div className="mt-1 flex items-center gap-1.5 text-[12px] text-gray-500">
            <BadgeCheck className="h-3.5 w-3.5 text-brand-500" />
            <span className="font-medium text-gray-700">Driver</span>
            <span className="text-gray-300">·</span>
            <span>Verified email</span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => tapHaptic()}
          className="rounded-full text-gray-700 hover:bg-gray-100"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </Button>
      </header>

      {/* Contact */}
      <Section label="Contact">
        <Row icon={Mail} label="Email" value={user.email} />
        <Row
          icon={Phone}
          label="Phone"
          value={user.phone ?? "Not set"}
          placeholder={!user.phone}
        />
        <Row
          icon={MapPin}
          label="Default location"
          value="Westlands, Nairobi"
          placeholder
        />
      </Section>

      {/* Vehicles */}
      <Section
        label="Vehicles"
        actionLabel="Add"
        actionIcon={Plus}
        onAction={() => tapHaptic()}
      >
        {MOCK_VEHICLES.map((v) => (
          <Row
            key={v.id}
            icon={Car}
            label={`${v.year} ${v.make} ${v.model}`}
            value={`${v.plate} · ${v.color}`}
          />
        ))}
      </Section>

      {/* Preferences */}
      <Section label="Preferences">
        <Row icon={Bell} label="Notifications" value="Push & email" />
        <Row icon={Shield} label="Privacy" value="Number hidden until accepted" />
      </Section>

      {/* Support */}
      <Section label="Support">
        <Row icon={HelpCircle} label="Help center" value="FAQs & contact" />
        <Row icon={Lock} label="Terms & privacy" value="Read policies" />
      </Section>

      {/* Destructive — single row group, iOS Sign Out style */}
      <ul className="mt-8 overflow-hidden rounded-2xl border border-gray-200/70 bg-white">
        <li>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 px-4 py-3.5 text-[15px] font-semibold text-rose-600 transition-colors hover:bg-rose-50 active:bg-rose-100"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </li>
      </ul>

      <p className="mt-6 text-center text-[11px] text-gray-400">
        Mechanic · v0.1
      </p>
    </div>
  );
}

function Section({
  label,
  actionLabel,
  actionIcon: ActionIcon,
  onAction,
  children,
}: {
  label: string;
  actionLabel?: string;
  actionIcon?: React.ComponentType<{ className?: string }>;
  onAction?: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between px-3 pb-2">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-500">
          {label}
        </h2>
        {actionLabel ? (
          <button
            type="button"
            onClick={onAction}
            className="-mr-1 flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-semibold text-brand-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
          >
            {ActionIcon ? <ActionIcon className="h-3.5 w-3.5" /> : null}
            {actionLabel}
          </button>
        ) : null}
      </div>
      <ul className="overflow-hidden rounded-2xl border border-gray-200/70 bg-white divide-y divide-gray-100">
        {children}
      </ul>
    </section>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  placeholder,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  placeholder?: boolean;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={() => tapHaptic()}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-gray-50 active:bg-gray-100"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-500">
            {label}
          </p>
          <p
            className={`truncate text-sm ${
              placeholder ? "text-gray-400" : "font-medium text-gray-900"
            }`}
          >
            {value}
          </p>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-gray-300" />
      </button>
    </li>
  );
}
