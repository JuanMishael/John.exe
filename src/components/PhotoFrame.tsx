import Image from "next/image";
import TiltCard from "./TiltCard";

export default function PhotoFrame({
  width,
  height,
  eager = false,
}: {
  width: number;
  height: number;
  /* true where the photo is above the fold (about) — it's that page's LCP, and
     lazy loading would hold it back. Lower down (home) lazy is right. */
  eager?: boolean;
}) {
  return (
    /* corner 0: nothing in this kit is rounded — the notched
       --edge outline is the whole point of the pixel ramp */
    <TiltCard corner={0}>
      <div className="photo-frame">
        <div style={{ width, height, position: "relative", overflow: "hidden" }}>
          <Image
            src="/john-photo.jpg"
            alt="John Calimoso"
            fill
            sizes={`${width}px`}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            style={{ objectFit: "cover" }}
          />
        </div>
        <span className="photo-date">&apos;26 08 14</span>
      </div>
    </TiltCard>
  );
}
