export type TileData = {
  text: string;
};
/** A content tile. */
export default function Tile({ d }: { d: TileData }) {
  return (
    <div className="block" role="listitem">
      <label className="flex justify-start items-center gap-1 font-medium cursor-default 2xl:gap-[4.5px] before:content-['_'] before:table before:w-0 before:h-0 before:text-foreground before:text-base before:font-medium before:leading-6 2xl:before:text-lg 2xl:before:leading-[1.6875rem] after:content-['_'] after:table after:w-0 after:h-0 after:text-foreground after:text-base after:font-medium after:leading-6 2xl:after:text-lg 2xl:after:leading-[1.6875rem]">
        <div className="w-3 h-3 border border-solid border-muted-foreground block float-left -ml-1 rounded-[50%] leading-5.5 2xl:w-[0.8375rem] 2xl:h-[0.8375rem] 2xl:ml-[-4.5px] 2xl:leading-6" />
        <span className="block text-muted-foreground text-[0.625rem] leading-[0.875rem] tracking-[0.4px] uppercase cursor-pointer 2xl:text-[0.6875rem] 2xl:leading-[0.9375rem] 2xl:tracking-[0.45px]" htmlFor="radio">
          {d.text}
        </span>
      </label>
    </div>
  );
}
