import type { ReactNode } from "react";
import type { MediaTile2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type MediaTile2Data = {
  id: string;
  icon: ReactNode;
  label: string;
};
/** A media tile. */
export default function MediaTile2({ d, styles }: { d: MediaTile2Data; styles: MediaTile2Styles }) {
  return (
    <button className={cn("border border-solid border-color-006 flex relative isolate px-3.5 rounded-full justify-center items-center gap-2 text-color-011 text-sm leading-5 text-center whitespace-nowrap text-nowrap cursor-pointer h-8 max-md:min-h-8 max-md:max-w-full max-md:py-1.5 max-md:text-left max-md:[white-space:inherit] max-md:[text-wrap:initial] max-md:h-auto", styles.className)} data-component="button" id={d.id} type="button">
      <svg className="w-4 h-4 block my-1 -mx-0.5 self-center shrink-0 overflow-hidden align-middle text-color-002 pointer-events-none max-md:my-0.5" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{d.icon}</svg>
      <span className={cn("block [background-size:200%] [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:var(--clr-0)]", styles.className2)} style={{ backgroundImage: "linear-gradient(120deg, var(--color-002) 0%, var(--color-002) 35%, var(--clr-18) 50%, var(--color-002) 65%, var(--color-002) 100%)" }}>
        {d.label}
      </span>
    </button>
  );
}
