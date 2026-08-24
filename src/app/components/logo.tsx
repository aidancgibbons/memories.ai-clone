import type { ReactNode } from "react";
import type { LogoStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type LogoData = {
  icon: ReactNode;
};
/** A logo. */
export default function Logo({ d, styles }: { d: LogoData; styles: LogoStyles }) {
  return (
    <div className={cn("h-10 block absolute max-lg:h-2 2xl:h-[2.7875rem] before:content-['_'] before:table before:w-0 before:h-0 before:text-foreground before:text-base before:leading-6 2xl:before:text-lg 2xl:before:leading-[1.6875rem] after:content-['_'] after:table after:w-0 after:h-0 after:text-foreground after:text-base after:leading-6 2xl:after:text-lg 2xl:after:leading-[1.6875rem]", styles.className)}>
      <svg className="w-auto h-10 inline overflow-hidden max-lg:h-2 2xl:h-[2.8125rem]" data-component="icon" fill="none" height="100%" viewBox="0 0 40 40" width="100%" xmlns="http://www.w3.org/2000/svg">{d.icon}</svg>
      {" "}
    </div>
  );
}
