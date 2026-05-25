import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Geist, Fraunces } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  axes: ["opsz", "SOFT"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Mechanic — Find Trusted Mechanics Near You",
  description:
    "On-demand automotive services platform. Find nearby mechanics and garages, request mobile mechanics for roadside breakdowns, and get transparent pricing with verified professionals.",
  keywords: [
    "mechanic",
    "auto repair",
    "roadside assistance",
    "mobile mechanic",
    "garage",
    "car repair",
  ],
  openGraph: {
    title: "Mechanic — Find Trusted Mechanics Near You",
    description:
      "On-demand automotive services platform. Find nearby mechanics, request roadside assistance, and get transparent pricing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", plusJakarta.variable, "font-sans", geist.variable, fraunces.variable)}
    >
      <head>
        <meta name="theme-color" content="#1D9E75" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="default"
        />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
