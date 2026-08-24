import type { TextLink3Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type TextLink3Data = {
  href: string;
  label: string;
  target?: string;
};
/** A text link. */
export default function TextLink3({ d, styles }: { d: TextLink3Data; styles: TextLink3Styles }) {
  return (
    <a className="flex relative z-1 max-w-full justify-start items-start cursor-pointer" data-component="link" href={d.href} target={d.target}>
      <div className={cn("block leading-[1.375rem] tracking-[-0.48px] max-md:text-sm max-md:leading-[1.1875rem] max-md:tracking-[-0.42px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px]", styles.className)}>
        {d.label}
      </div>
    </a>
  );
}
