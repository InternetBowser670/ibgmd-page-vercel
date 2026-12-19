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

function getMonogram(name: string) {
  const parts = name.replace(/[^a-zA-Z0-9 ]+/g, " ").trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function StatusLed({ status }: { status: string }) {
  if (status === "active") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-green-400 whitespace-nowrap">
        <span
          className="hud-status-dot bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"
          aria-hidden="true"
        />
        [ACTIVE]
      </span>
    );
  }
  if (status === "dev") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-yellow-400 whitespace-nowrap">
        <span
          className="hud-status-dot bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.75)]"
          aria-hidden="true"
        />
        [DEV]
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-red-400 whitespace-nowrap">
      <span
        className="hud-status-dot bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.75)]"
        aria-hidden="true"
      />
      [TERM]
    </span>
  );
}

export default function ProjectEl(props: Project) {
  const name = props.name || "Project";
  const desc = props.desc || "";
  const date = props.date || "";
  const prjType = props.prjType || "site";
  const imgUrl = typeof props.imgUrl === "string" ? props.imgUrl : undefined;
  const prjStatus = props.prjStatus || "active";
  const prjUrl = props.prjUrl;
  const host = getHost(prjUrl);

  return (
    <article className="border border-blue-500/40 bg-[#02060e]/85 hover:border-blue-400/75 transition-colors rounded-[3px] p-4 flex flex-col gap-2.5 min-w-0">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          {imgUrl ? (
            <div className="w-9 h-9 rounded-[3px] bg-white p-1 border border-white/15 shrink-0 flex items-center justify-center overflow-hidden">
              <Image
                alt={`${name} logo`}
                src={imgUrl}
                width={36}
                height={36}
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div className="w-9 h-9 rounded-[3px] bg-slate-900/90 border border-blue-500/45 text-blue-400 text-xs font-extrabold shrink-0 flex items-center justify-center">
              {getMonogram(name)}
            </div>
          )}
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold text-blue-400 truncate">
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
            <p className="text-[10px] text-slate-400 truncate">
              {prjType.toUpperCase()} · {date}
              {host ? ` · ${host}` : ""}
            </p>
          </div>
        </div>
        <StatusLed status={prjStatus} />
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
    </article>
  );
}
