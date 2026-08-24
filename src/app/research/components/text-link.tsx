export type TextLinkData = {
  href: string;
  label: string;
};
/** A text link. */
export default function TextLink({ d }: { d: TextLinkData }) {
  return (
    <a className="flex relative z-1 max-w-full justify-start items-start cursor-pointer" data-component="link" href={d.href}>
      <div className="block leading-[1.375rem] tracking-[-0.48px] max-md:text-sm max-md:leading-[1.1875rem] max-md:tracking-[-0.42px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px]">
        {d.label}
      </div>
    </a>
  );
}
