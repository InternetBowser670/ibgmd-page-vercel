import ChangelogElements from "@/ui/changelog/changelog-elements";

export default function Page() {
  return (
    <section className="hud-panel hud-panel-blue p-4 sm:p-5 flex flex-col gap-3">
      <div className="hud-sec-head mb-0">
        <span>// GIT LOG --ONELINE</span>
        <span className="text-slate-400 font-semibold">
          Updates to internetbowser.com
        </span>
      </div>
      <ChangelogElements />
    </section>
  );
}
