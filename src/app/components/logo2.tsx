import type { Logo2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type Logo2Data = {
  href: string;
  imgSrc: string;
};
/** A logo. */
export default function Logo2({ d, styles }: { d: Logo2Data; styles: Logo2Styles }) {
  return (
    <div className="h-36 min-h-36 flex justify-center items-center 2xl:h-[10.0375rem] 2xl:min-h-[10.0375rem]">
      <a className={cn("w-full h-full flex relative z-1 max-w-full -mb-px justify-center items-center text-surface cursor-pointer 2xl:mb-[-1.1px]", styles.className)} data-component="link" href={d.href}>
        <img className={cn("h-[2.0625rem] block max-w-full overflow-clip align-middle max-md:max-w-[80%] max-md:object-contain 2xl:h-[2.3125rem]", styles.className2)} data-component="image" alt="" height="33" src={d.imgSrc} width="Auto" />
        <div className={cn("w-3 h-3 flex absolute bottom-[-0.5px] left-[-0.5px] z-1 min-w-0 flex-col justify-center items-center 2xl:w-[0.8375rem] 2xl:h-[0.8375rem] 2xl:-bottom-[0.0375rem] 2xl:-left-[0.0375rem] before:content-['_'] before:table before:w-0 before:h-0 before:text-surface before:text-base before:leading-6 2xl:before:text-lg 2xl:before:leading-[1.6875rem] after:content-['_'] after:table after:w-0 after:h-0 after:text-surface after:text-base after:leading-6 2xl:after:text-lg 2xl:after:leading-[1.6875rem]", styles.className3)}>
          <svg className={cn("w-auto h-3 block overflow-hidden 2xl:h-[0.8125rem]", styles.className4)} data-component="icon" fill="none" height="100%" viewBox="0 0 12 12" width="100%" xmlns="http://www.w3.org/2000/svg">
            <line y1="-0.5" x2="12" y2="-0.5" transform="matrix(1 0 0 -1 0 11)" stroke="currentColor" />
            <path d="M0.5 11L0.5 0" stroke="currentColor" />
          </svg>
          {" "}
        </div>
        <div className={cn("w-3 h-3 flex absolute right-[-0.5px] bottom-[-0.5px] z-1 min-w-0 flex-col justify-center items-center 2xl:w-[0.8375rem] 2xl:h-[0.8375rem] 2xl:-right-[0.0375rem] 2xl:-bottom-[0.0375rem] before:content-['_'] before:table before:w-0 before:h-0 before:text-surface before:text-base before:leading-6 2xl:before:text-lg 2xl:before:leading-[1.6875rem] after:content-['_'] after:table after:w-0 after:h-0 after:text-surface after:text-base after:leading-6 2xl:after:text-lg 2xl:after:leading-[1.6875rem]", styles.className5)}>
          <svg className={cn("w-auto h-3 block overflow-hidden 2xl:h-[0.8125rem]", styles.className6)} data-component="icon" fill="none" height="100%" viewBox="0 0 12 12" width="100%" xmlns="http://www.w3.org/2000/svg">
            <line y1="-0.5" x2="12" y2="-0.5" transform="matrix(1 0 0 -1 0 11)" stroke="currentColor" />
            <path d="M11.5 11L11.5 0" stroke="currentColor" />
          </svg>
          {" "}
        </div>
        <div className={cn("w-3 h-3 flex absolute top-[-0.5px] right-[-0.5px] z-1 min-w-0 flex-col justify-center items-center 2xl:w-[0.8375rem] 2xl:h-[0.8375rem] 2xl:-top-[0.0375rem] 2xl:-right-[0.0375rem] before:content-['_'] before:table before:w-0 before:h-0 before:text-surface before:text-base before:leading-6 2xl:before:text-lg 2xl:before:leading-[1.6875rem] after:content-['_'] after:table after:w-0 after:h-0 after:text-surface after:text-base after:leading-6 2xl:after:text-lg 2xl:after:leading-[1.6875rem]", styles.className7)}>
          <svg className={cn("w-auto h-3 block overflow-hidden 2xl:h-[0.8125rem]", styles.className8)} data-component="icon" fill="none" height="100%" viewBox="0 0 12 12" width="100%" xmlns="http://www.w3.org/2000/svg">
            <line y1="-0.5" x2="12" y2="-0.5" transform="matrix(1 0 0 -1 0 0)" stroke="currentColor" />
            <path d="M11.5 12L11.5 1" stroke="currentColor" />
          </svg>
          {" "}
        </div>
        <div className={cn("w-3 h-3 flex absolute top-[-0.5px] left-0 z-1 min-w-0 flex-col justify-center items-center 2xl:w-[0.8375rem] 2xl:h-[0.8375rem] 2xl:-top-[0.0375rem] before:content-['_'] before:table before:w-0 before:h-0 before:text-surface before:text-base before:leading-6 2xl:before:text-lg 2xl:before:leading-[1.6875rem] after:content-['_'] after:table after:w-0 after:h-0 after:text-surface after:text-base after:leading-6 2xl:after:text-lg 2xl:after:leading-[1.6875rem]", styles.className9)}>
          <svg className={cn("w-auto h-3 block overflow-hidden 2xl:h-[0.8125rem]", styles.className10)} data-component="icon" fill="none" height="100%" viewBox="0 0 12 12" width="100%" xmlns="http://www.w3.org/2000/svg">
            <line y1="-0.5" x2="12" y2="-0.5" transform="matrix(1 0 0 -1 0 0)" stroke="currentColor" />
            <path d="M0.5 12L0.5 1" stroke="currentColor" />
          </svg>
          {" "}
        </div>
      </a>
    </div>
  );
}
