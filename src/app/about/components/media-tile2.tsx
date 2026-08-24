import type { MediaTile2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type MediaTile2Data = {
  alt: string;
  imgSrc: string;
  text: string;
  text2: string;
  text3: string;
  imgSrc2: string;
};
/** A media tile. */
export default function MediaTile2({ d, styles }: { d: MediaTile2Data; styles: MediaTile2Styles }) {
  return (
    <div className="flex flex-col gap-8 2xl:gap-[35.7px]">
      <div className="flex justify-start items-center gap-6 max-md:flex-col max-md:items-start max-md:gap-4 2xl:gap-[1.675rem]">
        <img className="w-35 h-35 block max-w-full overflow-clip object-cover aspect-square align-middle 2xl:w-39 2xl:h-39" data-component="image" alt={d.alt} src={d.imgSrc} width="140" />
        <div className="flex flex-col gap-2 2xl:gap-[0.5625rem]">
          <div className="block text-2xl leading-[1.8125rem] tracking-[-0.72px] max-md:tracking-[-0.6px] 2xl:text-[1.6875rem] 2xl:leading-[2rem] 2xl:tracking-[-0.8px]">
            {d.text}
          </div>
          <div className="flex flex-col gap-1 2xl:gap-[4.5px]">
            <div className="block leading-[1.375rem] tracking-[-0.48px] max-md:text-sm max-md:leading-[1.1875rem] max-md:tracking-[-0.42px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px]">
              {d.text2}
            </div>
            <div className="block text-color-013 leading-[1.375rem] tracking-[-0.48px] max-md:text-sm max-md:leading-[1.1875rem] max-md:tracking-[-0.42px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px]">
              {d.text3}
            </div>
          </div>
          <img className={cn("w-[4.9375rem] block max-w-full mt-2 overflow-clip align-middle max-md:mt-0 2xl:mt-[0.5625rem]", styles.className)} data-component="image" alt="" src={d.imgSrc2} width="79" />
        </div>
      </div>
      <div className="h-px block relative z-1 bg-surface before:content-[''] before:block before:absolute before:-inset-y-[0.5625rem] before:inset-x-0 before:h-[1.1875rem]" />
    </div>
  );
}
