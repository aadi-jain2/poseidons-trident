import Image from "next/image";
import { cx } from "@/lib/utils";

/**
 * The signature oil-water interface motif from
 * website-handoff/03_VISUAL_DESIGN_SYSTEM.md §6: "a thin, irregular but
 * controlled line can divide physical and biological content." Used
 * sparingly at meaningful narrative transitions, not as generic page
 * furniture. Purely decorative -- aria-hidden -- since it never carries
 * information not already in the surrounding text.
 */
export function OilWaterDivider({ className }: { className?: string }) {
  return (
    <div className={cx("relative mx-auto h-10 w-full max-w-[640px]", className)} aria-hidden="true">
      <Image
        src="/images/motifs/oil-water-interface.png"
        alt=""
        fill
        sizes="640px"
        className="object-cover object-[center_53%] opacity-80"
      />
    </div>
  );
}
