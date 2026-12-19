import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hud-panel p-6 sm:p-8 flex flex-col gap-4 max-w-xl mx-auto my-8">
      <div className="hud-sec-head mb-0">
        <span className="text-red-400">// ERR_404</span>
        <span className="text-slate-400 font-semibold">status 404</span>
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="hud-space-italic text-3xl sm:text-4xl text-blue-500">
          404: Not Found
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Could not locate the requested route on this host.
        </p>
      </div>
      <div>
        <Link
          href="/"
          className="inline-flex items-center px-3 py-1.5 rounded-[3px] text-xs font-bold text-blue-300 bg-blue-500/15 border border-blue-500/50 hover:border-red-500 hover:text-red-200 transition-colors"
        >
          [cd ~] Return Home
        </Link>
      </div>
    </section>
  );
}
