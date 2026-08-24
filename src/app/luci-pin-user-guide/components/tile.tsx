import type { TileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type TileData = {
  text: string;
  text2: string;
};
/** A content tile. */
export default function Tile({ d, styles }: { d: TileData; styles: TileStyles }) {
  return (
    <tr className={cn("table-row align-middle [border-collapse:collapse]", styles.className)}>
      <td className="border-t border-solid border-t-color-005 table-cell py-2.5 px-[0.8125rem] align-top text-color-004 [border-collapse:collapse]">
        {d.text}
      </td>
      <td className="border-t border-solid border-t-color-005 table-cell py-2.5 px-[0.8125rem] align-top text-color-004 [border-collapse:collapse]">
        {d.text2}
      </td>
    </tr>
  );
}
