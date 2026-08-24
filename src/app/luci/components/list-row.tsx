import type { ListRowStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type ListRowData = {
  href: string;
  label: string;
};
/** A list row. */
export default function ListRow({ d, styles }: { d: ListRowData; styles: ListRowStyles }) {
  return (
    <li className={cn("list-item", styles.className)}>
      <a className="inline text-background text-xs leading-[1.125rem] cursor-pointer md:max-lg:text-base md:max-lg:leading-[1.4375rem]" data-component="link" href={d.href}>
        {d.label}
      </a>
    </li>
  );
}
