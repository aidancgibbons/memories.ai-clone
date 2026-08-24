import type { Logo2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type Logo2Data = {
  href: string;
  alt: string;
};
/** A logo. */
export default function Logo2({ d, styles }: { d: Logo2Data; styles: Logo2Styles }) {
  return (
    <a className={cn("h-6 block cursor-pointer", styles.className)} data-component="link" href={d.href} rel="noopener noreferrer" target="_blank">
      <img className={cn("h-6 block max-w-full overflow-clip align-middle", styles.className2)} data-component="image" alt={d.alt} src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" />
    </a>
  );
}
