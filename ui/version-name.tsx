import Link from "next/link";
import React from "react";

export default function VersionName() {
  return (
    <footer className="border-t border-blue-500/25 pt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
      <span>Made by InternetBowser · Houston, TX</span>
      <div className="flex items-center gap-4">
        <a
          href="https://github.com/InternetBowser670"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-400 transition-colors"
        >
          GitHub
        </a>
        <Link href="/projects" className="hover:text-blue-400 transition-colors">
          Projects
        </Link>
        <Link
          href="/changelog"
          className="hover:text-blue-400 transition-colors"
        >
          Changelog
        </Link>
      </div>
    </footer>
  );
}
