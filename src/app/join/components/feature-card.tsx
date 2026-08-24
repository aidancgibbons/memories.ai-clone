export type FeatureCardData = {
  title: string;
  description: string;
};
/** A feature card. */
export default function FeatureCard({ d }: { d: FeatureCardData }) {
  return (
    <div className="flex flex-col">
      <div className="h-full block relative z-1 bg-surface" />
      <div className="flex max-w-116 py-6 flex-col gap-10 2xl:max-w-[517.5px] 2xl:py-[1.675rem] 2xl:gap-[2.7875rem]">
        <h3 className="block text-2xl leading-[1.8125rem] tracking-[-0.72px] max-md:tracking-[-0.6px] 2xl:text-[1.6875rem] 2xl:leading-[2rem] 2xl:tracking-[-0.8px]" data-component="heading">
          {d.title}
        </h3>
        <div className="flex flex-col justify-start items-start gap-4 2xl:gap-[1.1125rem]">
          <p className="block text-muted-foreground leading-[1.375rem] tracking-[-0.48px] max-md:text-sm max-md:leading-[1.1875rem] max-md:tracking-[-0.42px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px]">
            {d.description}
          </p>
        </div>
      </div>
      <div className="h-full block relative z-1 bg-surface" />
    </div>
  );
}
