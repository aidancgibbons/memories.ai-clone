export type TextLink3Data = {
  href: string;
  label: string;
};
/** A text link. */
export default function TextLink3({ d }: { d: TextLink3Data }) {
  return (
    <a className="flex relative z-1 max-w-full justify-start items-start cursor-pointer" data-component="link" href={d.href}>
      <div className="block text-background text-[0.625rem] font-medium leading-[0.875rem] tracking-[0.2px] uppercase whitespace-nowrap 2xl:text-[0.6875rem] 2xl:leading-[0.9375rem] 2xl:tracking-[0.22px]">
        {d.label}
      </div>
    </a>
  );
}
