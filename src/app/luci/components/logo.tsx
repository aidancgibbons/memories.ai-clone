import type { LogoStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type LogoData = Record<string, never>;
/** A logo. */
export default function Logo({ d, styles }: { d: LogoData; styles: LogoStyles }) {
  return (
    <div className={cn("w-[32.35rem] block min-w-0 pl-14 shrink-0 basis-2/5 max-md:w-[19.1rem] max-md:pl-3.5 max-md:basis-4/5 md:max-lg:w-[314.5px] md:max-lg:pl-[72.9px] 2xl:w-[48.35rem]", styles.className)} aria-roledescription="slide" role="group">
      <div className="h-full block p-[3.5px] md:max-lg:p-[0.2875rem]">
        <div className="h-full block relative rounded-[7px] overflow-hidden bg-color-003 aspect-video md:max-lg:rounded-[9.1px]">
          <img className="w-full block max-w-full overflow-clip object-cover align-middle h-full" data-component="image" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" />
        </div>
      </div>
    </div>
  );
}
