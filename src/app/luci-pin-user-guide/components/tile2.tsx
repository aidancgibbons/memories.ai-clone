import type { Tile2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type Tile2Data = {
  text: string;
  text2: string;
};
/** A content tile. */
export default function Tile2({ d, styles }: { d: Tile2Data; styles: Tile2Styles }) {
  return (
    <tr className={cn("table-row align-middle [border-collapse:collapse]", styles.className)}>
      <td className="border-t border-solid border-t-color-005 table-cell py-2.5 px-[0.8125rem] align-top text-color-004 [border-collapse:collapse]">
        <span className={cn("h-3 border border-solid border-border inline-block mr-1.5 rounded-[50%] [vertical-align:-1px] [border-collapse:collapse]", styles.className2)} />
        {d.text}
      </td>
      <td className="border-t border-solid border-t-color-005 table-cell py-2.5 px-[0.8125rem] align-top text-color-004 [border-collapse:collapse]">
        {d.text2}
      </td>
    </tr>
  );
}
