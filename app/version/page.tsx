import Link from "next/link";

export default function Page() {
  return (
    <section className="hud-panel hud-panel-blue p-5 flex flex-col gap-3">
      <div className="hud-sec-head mb-0">
        <span>// VERSION_ARCHIVE</span>
        <Link
          href="/changelog"
          className="text-red-300 hover:text-blue-300 transition-colors"
        >
          [open ./changelog →]
        </Link>
      </div>
      <p className="text-xs sm:text-sm text-slate-300">
        0.3.0 - Vastly improved changelog, making /version obsolete.
      </p>
    </section>
  );
}
