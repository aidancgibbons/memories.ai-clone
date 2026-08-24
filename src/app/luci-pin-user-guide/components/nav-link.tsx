import type { NavLinkStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type NavLinkData = {
  href: string;
  label: string;
  label2: string;
};
/** A navigation link. */
export default function NavLink({ d, styles }: { d: NavLinkData; styles: NavLinkStyles }) {
  return (
    <a className={cn("h-12 border-l-[3px] border-solid flex py-[0.6875rem] px-5.5 items-baseline gap-3 text-[0.9375rem] leading-[1.625rem] cursor-pointer", styles.className)} data-component="button" href={d.href}>
      <span className="w-5.5 block min-w-5.5 text-accent font-bold">
        {d.label}
      </span>
      {d.label2}
    </a>
  );
}
