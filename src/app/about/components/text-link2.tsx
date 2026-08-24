import type { TextLink2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type TextLink2Data = {
  ariacurrent?: string;
  href: string;
  label: string;
  target?: string;
};
/** A text link. */
export default function TextLink2({ d, styles }: { d: TextLink2Data; styles: TextLink2Styles }) {
  return (
    <a className="flex relative z-1 max-w-full justify-start items-start cursor-pointer" data-component="link" aria-current={d.ariacurrent} href={d.href} target={d.target}>
      <div className={cn("block leading-[1.375rem] tracking-[-0.48px] max-md:text-sm max-md:leading-[1.1875rem] max-md:tracking-[-0.42px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px]", styles.className)}>
        {d.label}
      </div>
    </a>
  );
}
