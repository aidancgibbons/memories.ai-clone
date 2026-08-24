export type TextLinkData = {
  href: string;
  label: string;
  description: string;
};
/** A text link. */
export default function TextLink({ d }: { d: TextLinkData }) {
  return (
    <a className="flex min-w-0 max-w-full items-start gap-x-3 grid-cols-[max-content_1fr] grid-rows-[auto] [grid-auto-columns:1fr] cursor-pointer" href={d.href}>
      <div className="flex min-w-0 flex-col justify-center items-start gap-1">
        <div className="block relative z-1 min-w-0">
          <div className="block leading-[1.375rem] tracking-[-0.48px]">
            {d.label}
          </div>
        </div>
        <p className="block min-w-0 text-muted-foreground text-sm leading-[1.0625rem] tracking-[-0.42px] max-md:hidden">
          {d.description}
        </p>
      </div>
    </a>
  );
}
