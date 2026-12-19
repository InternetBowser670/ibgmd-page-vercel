import ProjectElements, { projects } from "@/ui/projects/project-elements";

export default function Page() {
  const activeCount = Object.values(projects).filter(
    (p) => p.status === "active"
  ).length;

  return (
    <section className="hud-panel hud-panel-blue p-4 sm:p-5 flex flex-col gap-4">
      <div className="hud-sec-head mb-0">
        <span>// PROJECTS [{activeCount} ACTIVE]</span>
        <span className="text-green-400 font-bold">exit 0</span>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-slate-300 border border-blue-500/25 bg-[#02050c]/75 rounded-[3px] px-3 py-2">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="hud-status-dot bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.8)]"
            aria-hidden="true"
          />
          <span className="text-green-400 font-bold">[ACTIVE]</span> Available
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="hud-status-dot bg-yellow-400 shadow-[0_0_6px_rgba(250,204,21,0.75)]"
            aria-hidden="true"
          />
          <span className="text-yellow-400 font-bold">[DEV]</span> In
          development
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="hud-status-dot bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.75)]"
            aria-hidden="true"
          />
          <span className="text-red-400 font-bold">[TERM]</span> Terminated
        </span>
      </div>

      <ProjectElements />
    </section>
  );
}
