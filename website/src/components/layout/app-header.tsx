"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { isMockData } from "@/lib/data";
import { BrandMark } from "./brand-mark";
import { NAV_ITEMS } from "./nav-items";
import { ThemeToggle } from "./theme-toggle";

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-4 px-4 md:gap-8 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <BrandMark className="size-10" />
          <span className="text-base font-semibold sm:text-lg">Poultry Monitoring System</span>
        </Link>

        <nav aria-label="Main" className="hidden gap-1 md:flex">
          {NAV_ITEMS.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-16 items-center border-b-2 px-3 text-sm font-medium transition-colors",
                  active ? "border-brand text-foreground" : "border-transparent text-muted hover:text-foreground",
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {isMockData && (
            <span className="hidden rounded-md border border-border px-2 py-1 font-mono text-xs text-muted sm:inline">
              mock data
            </span>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
