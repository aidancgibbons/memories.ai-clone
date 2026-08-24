import type { Tile2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type Tile2Data = {
  sizes: string;
  imgSrc: string;
  srcSet: string;
  height?: string;
  width?: string;
};
/** A content tile. */
export default function Tile2({ d, styles }: { d: Tile2Data; styles: Tile2Styles }) {
  return (
    <img className={cn("w-full h-full block absolute top-0 left-0 max-w-full overflow-clip object-cover align-middle", styles.className)} data-component="image" alt="Memories.ai team" sizes={d.sizes} src={d.imgSrc} srcSet={d.srcSet} height={d.height} width={d.width} />
  );
}
