import type { ReactNode } from "react";
export type MediaTileData = {
  href: string;
  icon: ReactNode;
  label: string;
  id?: string;
};
/** A media tile. */
export default function MediaTile({ d }: { d: MediaTileData }) {
  return (
    <li className="list-item relative max-md:hidden">
      <a className="flex py-2 px-2.5 rounded-xl items-center gap-2.5 overflow-hidden text-color-012 text-sm leading-5 text-left cursor-pointer w-full h-9 max-md:hidden" data-component="link" href={d.href} id={d.id}>
        <svg className="w-auto h-4 block shrink-0 overflow-hidden align-middle max-md:hidden" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{d.icon}</svg>
        <span className="block overflow-hidden font-medium whitespace-nowrap text-nowrap max-md:hidden">
          {d.label}
        </span>
      </a>
    </li>
  );
}
