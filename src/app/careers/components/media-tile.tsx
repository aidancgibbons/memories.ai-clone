export type MediaTileData = {
  ariacontrols: string;
  id: string;
  text: string;
};
/** A media tile. */
export default function MediaTile({ d }: { d: MediaTileData }) {
  return (
    <div className="block z-900 text-left">
      <div className="h-full flex relative p-4 items-center gap-x-1 align-top whitespace-nowrap text-nowrap cursor-pointer 2xl:p-[1.1125rem] 2xl:gap-x-[4.5px]" data-component="button" aria-controls={d.ariacontrols} aria-expanded="false" aria-haspopup="menu" id={d.id} role="button">
        <div className="block text-background leading-[1.375rem] tracking-[-0.48px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px] 2xl:text-[color:inherit]">
          {d.text}
        </div>
        <div className="w-2 h-2 flex flex-col justify-center items-center text-background 2xl:w-[0.5625rem] 2xl:h-[0.5625rem] 2xl:text-[color:inherit] before:content-['_'] before:table before:w-0 before:h-0 before:text-background before:text-base before:leading-6 before:text-left max-lg:before:text-foreground max-lg:before:w-auto max-lg:before:h-auto 2xl:before:text-foreground 2xl:before:text-lg 2xl:before:leading-[1.6875rem] after:content-['_'] after:table after:w-0 after:h-0 after:text-background after:text-base after:leading-6 after:text-left max-lg:after:text-foreground max-lg:after:w-auto max-lg:after:h-auto 2xl:after:text-foreground 2xl:after:text-lg 2xl:after:leading-[1.6875rem]">
          <svg className="w-auto h-2 block overflow-hidden 2xl:h-[0.5625rem]" data-component="icon" fill="none" height="100%" viewBox="0 0 6 6" width="100%" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 5L5.59808 1.25L0.401924 1.25L3 5Z" fill="currentColor" />
          </svg>
          {" "}
        </div>
      </div>
    </div>
  );
}
