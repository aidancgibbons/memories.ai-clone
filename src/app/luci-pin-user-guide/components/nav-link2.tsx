export type NavLink2Data = {
  href: string;
  label: string;
};
/** A navigation link. */
export default function NavLink2({ d }: { d: NavLink2Data }) {
  return (
    <a className="h-[2.45rem] border-l-[3px] border-solid border-l-clr-0 flex py-2 pr-5.5 pl-12.5 items-baseline gap-3 text-color-019 text-sm leading-[1.4375rem] cursor-pointer" data-component="button" href={d.href}>
      {d.label}
    </a>
  );
}
