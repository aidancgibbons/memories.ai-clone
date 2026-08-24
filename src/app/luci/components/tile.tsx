import type { TileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type TileData = {
  text: string;
  text2: string;
  style?: string;
};
/** A content tile. */
export default function Tile({ d, styles }: { d: TileData; styles: TileStyles }) {
  return (
    <div className={cn("border border-solid border-color-007 block relative p-[24.5px] rounded-[21px] overflow-hidden bg-color-017 md:max-lg:p-8 md:max-lg:rounded-[27.3px]", styles.className)}>
      <div className={cn("block text-muted [font-family:GeistSans,_'GeistSans_Fallback',_ui-sans-serif,_system-ui,_sans-serif] text-lg leading-[1.5625rem] md:max-lg:text-[1.4375rem] md:max-lg:leading-[2rem]", styles.className2)}>
        {d.text}
      </div>
      <div className={cn("h-15 block absolute top-[45.5px] text-background [font-family:GeistSans,_'GeistSans_Fallback',_ui-sans-serif,_system-ui,_sans-serif] text-[2.5rem] font-bold leading-15 max-md:top-[3.9375rem] md:max-lg:top-[3.7rem]", styles.className3)}>
        {d.text2}
      </div>
      <div className={cn("block absolute [mix-blend-mode:lighten] max-md:w-[21.5625rem]", styles.className4)} style={d.style} />
    </div>
  );
}
