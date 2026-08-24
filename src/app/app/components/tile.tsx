import type { TileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type TileData = {
  ariachecked: string;
  label: string;
  label2: string;
};
/** A content tile. */
export default function Tile({ d, styles }: { d: TileData; styles: TileStyles }) {
  return (
    <button className={cn("h-8 border border-solid flex relative isolate px-3 rounded-3xl justify-center items-center gap-2 text-sm font-medium leading-5 text-center whitespace-nowrap text-nowrap cursor-pointer max-md:h-9", styles.className)} data-component="button" aria-checked={d.ariachecked} role="radio" type="button">
      <span className="block max-md:hidden">
        {d.label}
      </span>
      <span className="hidden min-w-0 max-md:block">
        {d.label2}
      </span>
    </button>
  );
}
