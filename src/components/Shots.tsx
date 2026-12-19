import Image from "next/image";
import type { Shot } from "@/lib/projects";

/* Screenshots side by side, each contained in an equal slot, so three phones
   or two desktop windows both fit whole, at any width, with no crop and no
   scrollbar. The frame around it decides the height. */
export default function Shots({
  shots,
  sizes,
  decorative = false,
}: {
  shots: Shot[];
  sizes: string;
  /* on a card the link already names the project; alt text there would be read
     out as part of every link */
  decorative?: boolean;
}) {
  return (
    <div style={{ height: "100%", display: "flex", gap: 12, padding: 12 }}>
      {shots.map((s) => (
        <div key={s.src} style={{ position: "relative", flex: 1, minWidth: 0 }}>
          <Image src={s.src} alt={decorative ? "" : s.alt} fill sizes={sizes} style={{ objectFit: "contain" }} />
        </div>
      ))}
    </div>
  );
}
