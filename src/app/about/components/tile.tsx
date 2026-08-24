export type TileData = {
  text: string;
  text2: string;
};
/** A content tile. */
export default function Tile({ d }: { d: TileData }) {
  return (
    <div className="flex pt-6 flex-col gap-6 2xl:pt-[1.675rem] 2xl:gap-[1.675rem]">
      <div className="flex flex-col gap-1 2xl:gap-[4.5px]">
        <div className="block leading-[1.375rem] tracking-[-0.48px] max-md:text-sm max-md:leading-[1.1875rem] max-md:tracking-[-0.42px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px]">
          {d.text}
        </div>
        <div className="block text-color-031 leading-[1.375rem] tracking-[-0.48px] max-md:text-sm max-md:leading-[1.1875rem] max-md:tracking-[-0.42px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px]">
          {d.text2}
        </div>
      </div>
      <div className="h-px block relative z-1 bg-surface before:content-[''] before:block before:absolute before:-inset-y-[0.5625rem] before:inset-x-0 before:h-[1.1875rem]" />
    </div>
  );
}
