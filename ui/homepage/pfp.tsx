import Image from "next/image";

export default function Pfp({ size = "1em" }: { size?: string }) {
  return (
    <div
      className="rounded-full overflow-hidden border-[1.5px] bg-white border-red-600 border-solid flex items-center justify-center shrink-0"
      style={{
        width: size,
        height: size,
      }}
    >
      <Image
        src="/goofyskull-nobg.png"
        alt="InternetBowser"
        width={40}
        height={40}
        className="w-[88%] h-[88%] object-contain"
        priority
      />
    </div>
  );
}
