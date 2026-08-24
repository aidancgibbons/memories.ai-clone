import type { FeatureCardStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type FeatureCardData = {
  title: string;
};
/** A feature card. */
export default function FeatureCard({ d, styles }: { d: FeatureCardData; styles: FeatureCardStyles }) {
  return (
    <div className={cn("h-46 flex justify-center items-center text-center cursor-pointer", styles.className)}>
      <h2 className="block text-[3.25rem] font-medium leading-[3.375rem] tracking-[-1.56px] max-md:text-4xl max-md:leading-[2.3125rem] max-md:tracking-[-1.08px] md:max-lg:text-[2.75rem] md:max-lg:leading-[2.8125rem] 2xl:text-[3.625rem] 2xl:leading-[3.75rem] 2xl:tracking-[-1.74px]" data-component="heading">
        {d.title}
      </h2>
    </div>
  );
}
