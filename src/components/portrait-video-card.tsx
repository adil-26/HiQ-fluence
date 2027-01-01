type PortraitVideoCardProps = {
  src?: string;
  eyebrow?: string;
  caption?: string;
  surface?: "light" | "dark";
};

/**
 * Editorial 9:16 portrait video frame matched to HiQfluence's charcoal & crimson aesthetic.
 */
export function PortraitVideoCard({
  src = "/videos/hiqfluence-launch.mp4",
  eyebrow = "9:16 Portrait Reel · HiQfluence",
  caption = "Short-form & channel retention preview",
  surface = "light",
}: PortraitVideoCardProps) {
  const frameClass =
    surface === "dark"
      ? "border-white/20 bg-[#141414] shadow-2xl"
      : "border-[#0b0b0b]/20 bg-[#0b0b0b] shadow-[0_14px_34px_rgba(11,11,11,0.14)]";

  return (
    <div className="mx-auto w-full max-w-[270px]">
      <div className={`overflow-hidden rounded-[1.5rem] border p-2.5 text-white ${frameClass}`}>
        <div className="mb-2 flex items-center justify-between px-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/80">
            <span className="size-1.5 rounded-full bg-[#e3141c]" />
            <span>{eyebrow}</span>
          </span>
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#e3141c]">
            9:16
          </span>
        </div>

        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.1rem] bg-black">
          <video
            src={src}
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        </div>

        <p className="mt-2 px-1 text-center text-[0.72rem] leading-snug text-white/75">
          {caption}
        </p>
      </div>
    </div>
  );
}
