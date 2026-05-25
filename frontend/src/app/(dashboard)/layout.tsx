"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Home, Inbox, User } from "lucide-react";
import { AuthProvider, useAuth } from "@/lib/auth";
import AppShell, { type NavLink } from "@/components/app/AppShell";

const navLinks: NavLink[] = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Requests", href: "/dashboard/requests", icon: Inbox },
  { label: "Profile", href: "/dashboard/profile", icon: User },
];

function DashboardGuard({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
    );
  }
  if (!user) return null;

  return (
    <AppShell
      brandName="Mechanic"
      brandColor="brand"
      navLinks={navLinks}
      profileHref="/dashboard/profile"
      showLocation
      showNotifications
      locationLabel="Westlands"
    >
      {children}
    </AppShell>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <DashboardGuard>{children}</DashboardGuard>
    </AuthProvider>
  );
}
