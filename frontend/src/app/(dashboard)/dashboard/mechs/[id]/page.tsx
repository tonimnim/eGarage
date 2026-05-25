"use client";

import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Car,
  Clock,
  MapPin,
  Send,
  ShieldCheck,
  Star,
} from "lucide-react";
import { tapHaptic } from "@/lib/haptic";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { MOCK_MECHS, MOCK_VEHICLES, SERVICE_CATEGORIES } from "../../_mocks";

const REVIEWS: { stars: number; name: string; text: string }[] = [
  {
    stars: 5,
    name: "Sarah K.",
    text: "Quick response, fixed my flat in 15 min. Very professional.",
  },
  {
    stars: 5,
    name: "Michael O.",
    text: "Knew exactly what was wrong. Fair price too.",
  },
  {
    stars: 4,
    name: "Grace W.",
    text: "Good service, just took a bit longer than expected.",
  },
];

export default function MechDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const mech = MOCK_MECHS.find((m) => m.id === Number(params.id));
  const [requestOpen, setRequestOpen] = useState(false);

  if (!mech) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      {/* Back */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>

      {/* Profile header — flat, no card */}
      <header className="mt-6 flex items-start gap-4">
        <div className="relative shrink-0">
          <Avatar className="h-20 w-20">
            <AvatarFallback className="bg-brand-100 text-2xl font-bold text-brand-700">
              {mech.initials}
            </AvatarFallback>
          </Avatar>
          <span
            className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-white ${
              mech.isOnline ? "bg-emerald-500" : "bg-gray-300"
            }`}
            aria-label={mech.isOnline ? "Available now" : "Offline"}
          />
        </div>

        <div className="min-w-0 flex-1 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-gray-900">
              {mech.name}
            </h1>
            {mech.isVerified ? (
              <ShieldCheck
                className="h-5 w-5 text-brand-500"
                aria-label="Verified"
              />
            ) : null}
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-600">
            <Badge variant="secondary" className="capitalize">
              {mech.type}
            </Badge>
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {mech.area} · {mech.distanceKm.toFixed(1)} km
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-gray-900">
                {mech.rating.toFixed(1)}
              </span>
              <span className="text-gray-500">({mech.reviewCount})</span>
            </span>
            <span
              className={`flex items-center gap-1.5 ${
                mech.isOnline ? "font-medium text-emerald-700" : "text-gray-500"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {mech.isOnline
                ? `Replies ~${mech.responseMinutes} min`
                : "Offline"}
            </span>
          </div>
        </div>
      </header>

      {/* About */}
      <section className="mt-8">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-500">
          About
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-700">{mech.bio}</p>
      </section>

      <Separator className="my-6" />

      {/* Specialties */}
      <section>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-500">
          Specialties
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {mech.specialties.map((s) => (
            <Badge
              key={s}
              variant="outline"
              className="border-brand-200 bg-brand-50 font-normal text-brand-700"
            >
              {s}
            </Badge>
          ))}
        </div>
      </section>

      <Separator className="my-6" />

      {/* Reviews — flat list with hairline dividers */}
      <section>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-500">
          Recent reviews
        </h2>
        <ul className="-mx-4 mt-2 divide-y divide-gray-200 sm:-mx-6 lg:-mx-8">
          {REVIEWS.map((r, i) => (
            <li key={i}>
              <ReviewRow {...r} />
            </li>
          ))}
        </ul>
      </section>

      {/* Sticky CTA */}
      <div className="sticky bottom-4 z-10 mt-8">
        <Button
          size="lg"
          className="h-12 w-full rounded-2xl bg-brand-500 text-base font-semibold shadow-lg shadow-brand-500/25 hover:bg-brand-600 active:scale-[0.99]"
          onClick={() => {
            tapHaptic(10);
            setRequestOpen(true);
          }}
          disabled={!mech.isOnline}
        >
          <Send className="h-4 w-4" />
          {mech.isOnline
            ? `Request ${mech.name.split(" ")[0]}`
            : "Currently offline"}
        </Button>
      </div>

      <RequestSheet
        open={requestOpen}
        onOpenChange={setRequestOpen}
        mech={mech}
        onSubmitted={() => {
          tapHaptic(15);
          setRequestOpen(false);
          router.push("/dashboard/requests");
        }}
      />
    </div>
  );
}

function ReviewRow({
  stars,
  name,
  text,
}: {
  stars: number;
  name: string;
  text: string;
}) {
  return (
    <div className="px-4 py-3 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${
                i < stars
                  ? "fill-amber-400 text-amber-400"
                  : "fill-gray-200 text-gray-200"
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-medium text-gray-700">{name}</span>
      </div>
      <p className="mt-1 text-sm text-gray-600">{text}</p>
    </div>
  );
}

function RequestSheet({
  open,
  onOpenChange,
  mech,
  onSubmitted,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mech: (typeof MOCK_MECHS)[number];
  onSubmitted: () => void;
}) {
  const [category, setCategory] = useState<string>("");
  const [description, setDescription] = useState("");

  // Driver's default vehicle (saved on Profile). For now: first in mocks.
  const vehicle = MOCK_VEHICLES[0];
  const hasMultiple = MOCK_VEHICLES.length > 1;
  const canSubmit = Boolean(category) && description.trim().length > 5;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="rounded-t-3xl border-t-0 sm:max-w-lg"
      >
        <SheetHeader className="text-left">
          <SheetTitle>Send a request to {mech.name}</SheetTitle>
          <SheetDescription>
            They&apos;ll see your details and decide. If they accept,
            you&apos;ll finish on WhatsApp or phone.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-4 overflow-y-auto px-4 pb-2">
          {/* Read-only vehicle chip */}
          {vehicle ? (
            <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-2 text-sm">
              <Car className="h-4 w-4 shrink-0 text-gray-500" />
              <span className="truncate">
                <span className="font-medium text-gray-900">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </span>
                <span className="ml-1.5 text-gray-500">{vehicle.plate}</span>
              </span>
              {hasMultiple ? (
                <button
                  type="button"
                  className="ml-auto shrink-0 text-xs font-semibold text-brand-600 hover:text-brand-700"
                >
                  Change
                </button>
              ) : null}
            </div>
          ) : (
            <Link
              href="/dashboard/profile"
              className="block rounded-xl border border-dashed border-amber-300 bg-amber-50 px-3 py-2.5 text-sm text-amber-800"
            >
              Add a vehicle on your profile to request service →
            </Link>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="category">Issue</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category" className="h-11">
                <SelectValue placeholder="What kind of issue?" />
              </SelectTrigger>
              <SelectContent>
                {SERVICE_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Describe what&apos;s happening</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="E.g. Front-left tyre punctured, parked along Outer Ring near Pipeline..."
              rows={4}
              className="resize-none"
            />
          </div>
        </div>

        <SheetFooter className="flex flex-row gap-2 border-t border-gray-100 bg-white p-4">
          <SheetClose asChild>
            <Button variant="outline" type="button" className="flex-1">
              Cancel
            </Button>
          </SheetClose>
          <Button
            type="button"
            disabled={!canSubmit || !vehicle}
            onClick={onSubmitted}
            className="flex-1 bg-brand-500 hover:bg-brand-600 active:scale-[0.99]"
          >
            <Send className="h-4 w-4" />
            Send request
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
