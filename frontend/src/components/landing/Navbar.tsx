import Link from "next/link";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Drivers", href: "#drivers" },
  { label: "Mechanics", href: "#mechanics" },
  { label: "Fleet", href: "#fleet" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200/50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white font-bold text-lg">
              M
            </span>
            <span className="text-xl font-bold text-gray-900">Mechanic</span>
          </Link>

          {/* Center: Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Desktop auth actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-brand-500 px-5 py-2 text-sm font-medium text-white hover:bg-brand-600 transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile: Hamburger menu */}
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
