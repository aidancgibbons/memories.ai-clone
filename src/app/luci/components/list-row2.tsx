import type { ListRow2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type ListRow2Data = {
  label: string;
};
/** A list row. */
export default function ListRow2({ d, styles }: { d: ListRow2Data; styles: ListRow2Styles }) {
  return (
    <li className={cn("list-item", styles.className)}>
      <a className="inline text-background text-xs leading-[1.125rem] cursor-pointer md:max-lg:text-base md:max-lg:leading-[1.4375rem]" data-component="link" href="https://memories.ai/app/login?utm_source=footer">
        {d.label}
      </a>
    </li>
  );
}
