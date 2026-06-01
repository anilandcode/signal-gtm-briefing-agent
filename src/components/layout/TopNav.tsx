"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/accounts", label: "Accounts" },
  { href: "/briefing", label: "Briefing" },
  { href: "/sources", label: "Sources" },
  { href: "/plan", label: "Plan" },
  { href: "/actions", label: "Actions" },
  { href: "/evals", label: "Evals" },
  { href: "/architecture", label: "Architecture" },
  { href: "/about", label: "About" },
];

export default function TopNav() {
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-20">
      <div className="max-w-screen-xl mx-auto px-4 flex items-center h-14 gap-6">
        <Link href="/" className="flex items-center gap-2 mr-4 shrink-0">
          <span className="font-semibold text-text-primary tracking-tight text-base">Signal</span>
          <span className="text-xs text-text-caption font-normal hidden sm:inline">GTM Briefing Agent</span>
        </Link>
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide flex-1">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-signal-blue-lt text-signal-blue"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
