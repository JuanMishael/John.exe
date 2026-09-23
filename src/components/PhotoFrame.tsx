import Image from "next/image";
import TiltCard from "./TiltCard";

export default function PhotoFrame({ width, height }: { width: number; height: number }) {
  return (
    /* corner 0: nothing in this kit is rounded — the notched
       --edge outline is the whole point of the pixel ramp */
    <TiltCard corner={0}>
      <div className="photo-frame">
        <div style={{ width, height, position: "relative", overflow: "hidden" }}>
          <Image src="/john-photo.jpg" alt="John Calimoso" fill sizes={`${width}px`} style={{ objectFit: "cover" }} />
        </div>
        <span className="photo-date">&apos;26 08 14</span>
      </div>
    </TiltCard>
  );
}
