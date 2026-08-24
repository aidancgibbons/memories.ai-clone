import type { MediaCardStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type MediaCardData = {
  href: string;
  alt: string;
  imgSrc: string;
  title: string;
  sizes?: string;
  srcSet?: string;
};
/** A card with media + heading. */
export default function MediaCard({ d, styles }: { d: MediaCardData; styles: MediaCardStyles }) {
  return (
    <div className="block" role="listitem">
      <a className={cn("inline-block max-w-full cursor-pointer", styles.className)} data-component="link" href={d.href}>
        <div className="h-px block relative z-1 bg-surface before:content-[''] before:block before:absolute before:-inset-y-[0.5625rem] before:inset-x-0 before:h-[1.1875rem]" />
        <div className="grid py-4 gap-4 [grid-auto-columns:1fr] grid-cols-[1fr_1.4fr] max-md:flex max-md:py-8 max-lg:flex-col max-md:gap-8 max-md:grid-cols-[5fr_7fr] 2xl:py-[1.1125rem] 2xl:gap-[1.1125rem]">
          <img className="w-65 h-40 block max-w-75 rounded-xs overflow-clip object-cover align-middle max-md:w-[21.4375rem] max-md:h-[13.0625rem] max-lg:max-w-full max-lg:aspect-[328/200] md:max-lg:w-[18.5625rem] md:max-lg:h-[11.3125rem] 2xl:w-72.5 2xl:h-44.5 2xl:max-w-[20.9125rem]" data-component="image" alt={d.alt} src={d.imgSrc} sizes={d.sizes} srcSet={d.srcSet} />
          <div className="flex flex-col justify-center items-start flex-1 gap-4 2xl:gap-[1.1125rem]">
            <h3 className="block text-2xl leading-[1.8125rem] tracking-[-0.72px] max-md:tracking-[-0.6px] 2xl:text-[1.6875rem] 2xl:leading-[2rem] 2xl:tracking-[-0.8px]" data-component="heading">
              {d.title}
            </h3>
            <div className="w-full flex max-w-93 justify-start items-center gap-2 max-md:max-w-none 2xl:max-w-[25.9375rem] 2xl:gap-[0.5625rem]">
              <div className="flex relative z-1 p-px rounded-[99px] justify-center items-center gap-2 overflow-hidden bg-surface 2xl:p-[1.1px] 2xl:rounded-[110.4px] 2xl:gap-[0.5625rem]">
                <div className="flex py-1.5 pr-1.5 pl-4 rounded-[56px] justify-between items-center gap-2 overflow-hidden bg-surface-2 2xl:py-[6.7px] 2xl:pr-[6.7px] 2xl:pl-[1.1125rem] 2xl:gap-[0.5625rem]">
                  <div className="block leading-[1.375rem] tracking-[-0.48px] max-md:text-sm max-md:leading-[1.1875rem] max-md:tracking-[-0.42px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px]">
                    Read more
                  </div>
                  <div className="w-6 h-6 flex rounded-[99px] justify-center items-center shrink-0 overflow-hidden bg-surface 2xl:w-[1.675rem] 2xl:h-[1.675rem] 2xl:rounded-[110.4px]">
                    <div className="w-2 h-2 flex 2xl:w-[0.5625rem] 2xl:h-[0.5625rem] before:content-['_'] before:table before:w-0 before:h-2 before:text-foreground before:text-base before:leading-6 2xl:before:h-[0.5625rem] 2xl:before:text-lg 2xl:before:leading-[1.6875rem] after:content-['_'] after:table after:w-0 after:h-2 after:text-foreground after:text-base after:leading-6 2xl:after:h-[0.5625rem] 2xl:after:text-lg 2xl:after:leading-[1.6875rem]">
                      <svg className="w-auto h-2 block overflow-hidden 2xl:h-[0.5625rem]" data-component="icon" fill="none" height="100%" viewBox="0 0 8 8" width="100%" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.26196 6.80798H3.36065V4.25535H0.808014V3.35404H3.36065V0.807983H4.26196V3.35404H6.80801V4.25535H4.26196V6.80798Z" fill="currentColor" />
                      </svg>
                      {" "}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}
