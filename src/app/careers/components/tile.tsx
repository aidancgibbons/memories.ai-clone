import type { TileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type TileData = {
  sizes: string;
  imgSrc: string;
  srcSet: string;
};
/** A content tile. */
export default function Tile({ d, styles }: { d: TileData; styles: TileStyles }) {
  return (
    <img className={cn("w-full h-full block absolute top-0 left-0 min-w-0 max-w-full overflow-clip object-cover align-middle", styles.className)} data-component="image" alt="Careers at Memories.ai — Build the Future of Visual Memory" sizes={d.sizes} src={d.imgSrc} srcSet={d.srcSet} />
  );
}
