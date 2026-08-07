"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/src/context/AuthContext";

import { navigation as headerNavigation } from "@/src/lib/navigation";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() ?? "/";
  const { user, logout } = useAuth();

  const linkClass = (href: string) => {
    const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
    return `transition ${active ? "text-[#E3B04B]" : "hover:text-[#E3B04B]"}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#D89A2B]/45 bg-[#060606]/90 px-4 py-2 backdrop-blur-xl">
      <div className="mx-auto flex h-16 min-h-[4rem] max-w-7xl items-center justify-between gap-3 px-2">
        <Link href="/" className="relative flex-shrink-0 h-14 w-36 sm:h-16 sm:w-44">
          <Image
            src="/GemReserve_Complete_Visual_Assets/01_branding/png/gemreserve_logo_horizontal_gold.png"
            alt="Gem Reserve logo"
            width={184}
            height={184}
            className="h-full w-full object-contain"
            priority
          />
        </Link>

        <div className="hidden lg:flex flex-1 items-center justify-center gap-2 overflow-visible whitespace-nowrap px-2">
          {headerNavigation.map((item) =>
            item.items ? (
              <div key={item.name} className="group relative inline-flex items-center">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 px-3 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-white/70 transition hover:text-[#E3B04B]"
                >
                  {item.name}
                  <span className="text-[0.65rem] text-white/40">▾</span>
                </button>

                <div className="absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 hidden min-w-[22rem] rounded-3xl border border-white/10 bg-[#060608]/95 p-4 shadow-[0_20px_80px_rgba(0,0,0,0.55)] group-hover:block group-focus-within:block pointer-events-auto">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className="block rounded-2xl px-3 py-2 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className={`${linkClass(item.href)} text-[0.72rem] font-semibold uppercase tracking-[0.18em]`}
              >
                {item.name}
              </Link>
            )
          )}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/waitlist"
            className="gold-button flex-shrink-0 rounded-[12px] border border-[#F3C463]/70 px-3 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.18em] transition duration-200 hover:-translate-y-0.5"
          >
            Join the Waitlist
          </Link>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-white/80 transition hover:bg-white/10 lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            <span className="text-lg">☰</span>
          </button>
        </div>
      </div>

      {isOpen ? (
        <div className="lg:hidden border-t border-white/10 bg-[#010102]/95 px-4 py-4">
          <div className="space-y-3">
            {headerNavigation.map((item) =>
              item.items ? (
                <div key={item.name}>
                  <div className="text-xs uppercase tracking-[0.24em] text-amber-300/80">{item.name}</div>
                  <div className="mt-2 space-y-2">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className="block rounded-2xl px-4 py-3 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block rounded-2xl px-4 py-3 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
                >
                  {item.name}
                </Link>
              )
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
