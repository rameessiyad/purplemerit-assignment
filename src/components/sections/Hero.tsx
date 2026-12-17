import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="flex flex-col items-center px-6 pb-16 pt-24 text-center">
      <p className="text-[12px] uppercase leading-4 tracking-[0.06em] text-[#888]">
        Placeholder Eyebrow Text
      </p>

      <h1 className="mt-5 max-w-[720px] text-balance text-[32px] font-bold leading-[1.2] text-[#333] sm:text-[40px] lg:text-[48px]">
        Lo-Fi Dummy Headline Goes Here
      </h1>

      <p className="mt-5 max-w-[548px] text-[17px] leading-[22px] text-[#777]">
        Placeholder supporting copy for the dummy landing page. This text stands
        in for real messaging until content is finalized.
      </p>

      <div className="mt-5 flex items-start gap-3">
        <Button variant="primary">Get Started</Button>
        <Button variant="outline">Learn More</Button>
      </div>

      <div className="mt-[22px] flex aspect-[1250/574] w-full max-w-[1000px] items-center justify-center bg-[#d9d9d9]">
        <span className="text-[12px] uppercase tracking-[0.05em] text-[#888]">
          Image Placeholder
        </span>
      </div>
    </section>
  );
}
