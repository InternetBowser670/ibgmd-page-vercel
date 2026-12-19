import { Version } from "@/src/lib/types";

export default function HomepageChangelogEl(props: Version) {
  const vername = props.vername || "0.2.8";
  const changes = props.changes || "";
  const date = props.date || "";
  const changeType = props.changeType || "site";

  const typeLabel =
    changeType === "site"
      ? "Site Update"
      : changeType === "convoes"
        ? "Convoes Update"
        : changeType;

  return (
    <article className="border border-blue-500/40 bg-[#02060e]/85 rounded-[3px] p-3.5 flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-extrabold text-blue-400">v{vername}</h2>
          <span className="inline-flex items-center px-1.5 py-0.5 rounded-[2px] text-[10px] font-bold text-blue-200 bg-blue-500/15 border border-blue-500/35">
            {typeLabel}
          </span>
        </div>
        <span className="text-[11px] font-semibold text-slate-400">{date}</span>
      </div>
      <p className="text-xs text-slate-300 leading-relaxed">{changes}</p>
    </article>
  );
}
