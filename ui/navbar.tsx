"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import clsx from "clsx";
import Pfp from "./homepage/pfp";

const links = [
  { name: "01:home", href: "/", external: false },
  { name: "02:projects", href: "/projects", external: false },
  { name: "03:log", href: "/changelog", external: false },
  {
    name: "04:donate",
    href: "https://www.buymeacoffee.com/internetbowser",
    external: true,
  },
  { name: "05:settings", href: "/settings", external: false },
];

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-3 z-30">
      <nav
        aria-label="Primary navigation"
        className="bg-[#050810]/95 backdrop-blur border border-blue-500/40 rounded px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-blue-400 font-bold hover:text-blue-300 transition-colors shrink-0"
        >
          <Pfp size="24px" />
          <span>ibgmd@houston:~</span>
        </Link>

        <div className="flex flex-wrap items-center gap-1">
          {links.map((link) => {
            const isActive =
              !link.external &&
              (link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`));

            const classes = clsx(
              "px-2 py-1 rounded-sm text-[11px] font-semibold border transition-colors whitespace-nowrap",
              isActive
                ? "text-slate-50 bg-blue-500/20 border-blue-500/60"
                : "text-slate-400 border-transparent hover:text-slate-100 hover:bg-blue-500/10 hover:border-blue-500/30"
            );

            if (link.external) {
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={classes}
                >
                  {link.name}
                </a>
              );
            }

            return (
              <Link key={link.name} href={link.href} className={classes}>
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center shrink-0 min-h-[26px]">
          {mounted && (
            <>
              <SignedOut>
                <SignInButton>
                  <button
                    type="button"
                    className="text-[11px] font-bold text-red-300 border border-red-600/60 hover:border-blue-500 hover:text-blue-200 px-2.5 py-1 rounded-sm transition-colors whitespace-nowrap"
                  >
                    [sign_in]
                  </button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
