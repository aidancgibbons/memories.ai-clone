export type ListRowData = {
  text: string;
};
/** A list row. */
export default function ListRow({ d }: { d: ListRowData }) {
  return (
    <li className="flex my-1 justify-start items-center gap-3 2xl:my-[4.5px] 2xl:gap-[0.8375rem]">
      <div className="block text-sm leading-[1.0625rem] tracking-[-0.42px] max-md:text-xs max-md:leading-[0.875rem] max-md:tracking-[-0.32px] 2xl:text-base 2xl:leading-[1.1875rem] 2xl:tracking-[-0.47px]">
        —
      </div>
      <div className="block">
        {d.text}
      </div>
    </li>
  );
}
