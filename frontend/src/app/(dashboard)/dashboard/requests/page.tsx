"use client";

import Link from "next/link";
import { Inbox } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { tapHaptic } from "@/lib/haptic";
import { MOCK_REQUESTS, type ServiceRequest } from "../_mocks";

const STATUS_TONE: Record<
  ServiceRequest["status"],
  { label: string; className: string }
> = {
  pending: {
    label: "Awaiting",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  accepted: {
    label: "Accepted",
    className: "border-brand-200 bg-brand-50 text-brand-700",
  },
  declined: {
    label: "Declined",
    className: "border-rose-200 bg-rose-50 text-rose-700",
  },
  expired: {
    label: "Expired",
    className: "border-gray-200 bg-gray-100 text-gray-600",
  },
};

export default function RequestsPage() {
  const requests = MOCK_REQUESTS;

  return (
    <div className="mx-auto max-w-3xl">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-500">
          Your outbox
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-gray-900 sm:text-3xl">
          Requests
        </h1>
      </header>

      {requests.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="-mx-4 mt-6 divide-y divide-gray-200 sm:-mx-6 lg:-mx-8">
          {requests.map((req) => (
            <li key={req.id}>
              <RequestRow request={req} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function RequestRow({ request }: { request: ServiceRequest }) {
  const tone = STATUS_TONE[request.status];
  return (
    <Link
      href={`/dashboard/mechs/${request.mechId}`}
      onClick={() => tapHaptic()}
      className="flex items-start gap-3 px-4 py-3.5 outline-none transition-colors hover:bg-gray-50 active:bg-gray-100 sm:gap-4 sm:px-6 lg:px-8"
    >
      <Avatar className="h-11 w-11 shrink-0">
        <AvatarFallback className="bg-brand-100 text-sm font-semibold text-brand-700">
          {request.mechInitials}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[15px] font-semibold text-gray-900">
            {request.mechName}
          </span>
          <Badge variant="outline" className={`shrink-0 ${tone.className}`}>
            {tone.label}
          </Badge>
        </div>

        <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[12px] leading-tight text-gray-500">
          <span className="font-medium text-gray-700">{request.category}</span>
          <span className="text-gray-300">·</span>
          <span>{request.vehicle}</span>
          <span className="text-gray-300">·</span>
          <span>{request.sentAt}</span>
        </div>

        <p className="mt-1 line-clamp-2 text-sm text-gray-600">
          {request.description}
        </p>
      </div>
    </Link>
  );
}

function EmptyState() {
  return (
    <div className="mt-10 flex flex-col items-center justify-center px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
        <Inbox className="h-5 w-5 text-gray-400" />
      </div>
      <p className="mt-4 text-sm font-medium text-gray-900">No requests yet</p>
      <p className="mt-1 max-w-xs text-xs text-gray-500">
        When you reach out to a mechanic, you&apos;ll see their response here.
      </p>
      <Button asChild className="mt-5 bg-brand-500 hover:bg-brand-600">
        <Link href="/dashboard">Find a mechanic</Link>
      </Button>
    </div>
  );
}
