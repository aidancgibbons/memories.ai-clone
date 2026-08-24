export type FeatureCardData = {
  title: string;
  description: string;
};
/** A feature card. */
export default function FeatureCard({ d }: { d: FeatureCardData }) {
  return (
    <div className="block">
      <div className="h-px block relative z-1 bg-surface before:content-[''] before:block before:absolute before:-inset-y-[0.5625rem] before:inset-x-0 before:h-[1.1875rem]" />
      <div className="flex max-w-108.5 py-8 flex-col gap-4 max-md:py-6 max-md:gap-6 2xl:max-w-[30.25rem] 2xl:py-[35.7px] 2xl:gap-[1.1125rem]">
        <h3 className="block text-2xl leading-[1.8125rem] tracking-[-0.72px] max-md:tracking-[-0.6px] 2xl:text-[1.6875rem] 2xl:leading-[2rem] 2xl:tracking-[-0.8px]" data-component="heading">
          {d.title}
        </h3>
        <p className="block leading-[1.375rem] tracking-[-0.48px] max-md:text-sm max-md:leading-[1.1875rem] max-md:tracking-[-0.42px] 2xl:leading-[1.5rem] 2xl:tracking-[-0.54px]">
          {d.description}
        </p>
      </div>
    </div>
  );
}
