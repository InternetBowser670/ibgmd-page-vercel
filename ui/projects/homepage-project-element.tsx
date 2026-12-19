import Image from "next/image";
import { Project } from "@/src/lib/types";

function getHost(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function StatusBadge({ status }: { status: string }) {
  if (status === "active") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-green-400 whitespace-nowrap">
        <span
          className="hud-status-dot bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.85)]"
          aria-hidden="true"
        />
        STATUS: ACTIVE
      </span>
    );
  }
  if (status === "dev") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-yellow-400 whitespace-nowrap">
        <span
          className="hud-status-dot bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.75)]"
          aria-hidden="true"
        />
        [DEV]
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-red-400 whitespace-nowrap">
      <span
        className="hud-status-dot bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.75)]"
        aria-hidden="true"
      />
      [TERM]
    </span>
  );
}

export default function HomepageProjectEl(props: Project) {
  const name = props.name || "Wormhole";
  const desc = props.desc || "";
  const date = props.date || "";
  const prjType = props.prjType || "site";
  const imgUrl = typeof props.imgUrl === "string" ? props.imgUrl : undefined;
  const prjStatus = props.prjStatus || "active";
  const prjUrl = props.prjUrl;
  const host = getHost(prjUrl);

  return (
    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
      <div className="flex items-start gap-3 flex-1 min-w-0">
        {imgUrl && (
          <div className="w-10 h-10 rounded-[3px] bg-white p-1 border border-blue-500/35 shrink-0 flex items-center justify-center overflow-hidden">
            <Image
              alt={`${name} logo`}
              src={imgUrl}
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <h2 className="text-base sm:text-lg font-extrabold text-blue-400">
              {prjUrl ? (
                <a
                  className="underline underline-offset-4 hover:text-blue-300 transition-colors"
                  href={prjUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {name}
                </a>
              ) : (
                <span>{name}</span>
              )}
            </h2>
            <span className="text-[11px] text-slate-400">
              ({prjType}) — {date}
            </span>
          </div>
          <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
            {desc}
          </p>
        </div>
      </div>

      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
        <StatusBadge status={prjStatus} />
        {host && (
          <span className="text-[10.5px] text-slate-400 break-all">{host}</span>
        )}
      </div>
    </div>
  );
}
