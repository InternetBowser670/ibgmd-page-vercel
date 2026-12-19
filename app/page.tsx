import Link from "next/link";
import { MapPinIcon } from "@heroicons/react/24/solid";
import { LatestProjectElement } from "@/ui/projects/project-elements";

const TECH_TRACK_1 = [
  { name: "vs code", color: "#007acc" },
  { name: "clerk", color: "#6c47ff" },
  { name: "express", color: "#e5e7eb" },
  { name: "tensorflow", color: "#ff6f00" },
  { name: "mongodb", color: "#00ed64" },
  { name: "windows 11", color: "#00a4ef" },
  { name: "github", color: "#f3f4f6" },
  { name: "tailwind css", color: "#38bdf8" },
  { name: "discord.js", color: "#5865f2" },
  { name: "webstorm", color: "#07c3f2" },
];

const TECH_TRACK_2 = [
  { name: "next.js", color: "#ffffff" },
  { name: "typescript", color: "#3178c6" },
  { name: "react", color: "#61dafb" },
  { name: "markdown", color: "#cbd5e1" },
  { name: "python", color: "#ffd43b" },
  { name: "html5", color: "#e34f26" },
  { name: "css3", color: "#1572b6" },
  { name: "javascript", color: "#f7df1e" },
  { name: "arch linux", color: "#1793d1" },
];

const SOCIALS = [
  {
    label: "DISCORD",
    href: "https://discordapp.com/users/1209132582650773586",
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  {
    label: "EMAIL",
    href: "mailto:internetbowser@gmail.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-3.5 h-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="3" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    ),
  },
  {
    label: "COFFEE",
    href: "https://buymeacoffee.com/internetbowser",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-3.5 h-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <path d="M6 2v3M10 2v3M14 2v3" />
      </svg>
    ),
  },
  {
    label: "GITHUB",
    href: "https://github.com/InternetBowser670",
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    ),
  },
];

function TechChip({ name, color }: { name: string; color: string }) {
  return (
    <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-[3px] bg-slate-900/75 border border-blue-500/25 text-[11px] font-semibold text-slate-200 whitespace-nowrap">
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <span>{name}</span>
    </span>
  );
}

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <section className="hud-panel p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-5 items-center">
          <div className="flex flex-col gap-3 min-w-0">
            <p className="text-xs font-bold text-green-400">
              $ whoami --verbose
            </p>
            <h1 className="hud-space-italic text-3xl sm:text-5xl text-blue-500 tracking-tight leading-none break-words">
              InternetBowser
              <span className="hud-cursor" aria-hidden="true" />
            </h1>
            <p className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
              <span className="hud-pin-wrap" aria-hidden="true">
                <MapPinIcon className="w-4 h-4 relative z-10 fill-red-500" />
              </span>
              <span>Houston, TX // Full stack web developer</span>
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] text-[10.5px] font-bold text-slate-200 bg-slate-900/70 border border-red-600/45 hover:border-blue-500 hover:text-blue-300 transition-colors"
                >
                  {s.icon}
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>

          <dl className="border border-blue-500/40 bg-[#02050c]/90 rounded-[3px] p-4 text-xs grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
            <dt className="text-red-500 font-bold">LOC</dt>
            <dd className="text-slate-200">Houston, Texas</dd>
            <dt className="text-red-500 font-bold">ROLE</dt>
            <dd className="text-slate-200">Full Stack Web Dev</dd>
            <dt className="text-red-500 font-bold">OS</dt>
            <dd className="text-slate-200">Win 11 / Arch Linux</dd>
            <dt className="text-red-500 font-bold">STACK</dt>
            <dd className="text-slate-200">Next.js · TS · Mongo</dd>
          </dl>
        </div>
      </section>

      <section className="hud-panel hud-panel-blue p-4 sm:p-5">
        <div className="hud-sec-head">
          <span>// 01 TOOLCHAIN</span>
          <span className="text-slate-400 font-semibold">
            marquee --dual-track
          </span>
        </div>
        <div className="hud-marquee-mask flex flex-col gap-2">
          <div className="overflow-hidden flex">
            <div className="hud-marquee-track hud-scroll-left">
              {[...TECH_TRACK_1, ...TECH_TRACK_1].map((item, idx) => (
                <TechChip key={`t1-${idx}`} name={item.name} color={item.color} />
              ))}
            </div>
          </div>
          <div className="overflow-hidden flex">
            <div className="hud-marquee-track hud-scroll-right">
              {[...TECH_TRACK_2, ...TECH_TRACK_2].map((item, idx) => (
                <TechChip key={`t2-${idx}`} name={item.name} color={item.color} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="hud-panel hud-panel-blue p-4 sm:p-5">
        <div className="hud-sec-head">
          <span>// 02 LATEST_DEPLOYMENT</span>
          <Link
            href="/projects"
            className="text-red-300 hover:text-blue-300 transition-colors font-bold"
          >
            [ls ./projects →]
          </Link>
        </div>
        <LatestProjectElement />
      </section>
    </div>
  );
}
