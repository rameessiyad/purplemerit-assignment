const bar = "rounded-full";

function SkeletonStat() {
  return (
    <div className="h-[109px] rounded-[14px] border border-[#e4e4e7] bg-white px-[21px] pt-[21px]">
      <div className={`${bar} h-[10px] w-[90px] bg-[#d9d7d0]`} />
      <div className="mt-[14px] h-[21px] w-[60px] rounded-[6px] bg-[#e1e0e5]" />
    </div>
  );
}

function SkeletonPanel() {
  return (
    <div className="h-[378px] rounded-[16px] border border-[#e4e4e7] bg-white px-[21px] pt-[21px]">
      <div className={`${bar} h-[10px] w-[320px] max-w-full bg-[#d9d7d0]`} />
      <div className="mt-[14px] space-y-[14px]">
        {[220, 320, 220, 320, 220].map((w, i) => (
          <div key={i} className={`${bar} h-[8px] bg-[#e6e5e1]`} style={{ width: w, maxWidth: "100%" }} />
        ))}
      </div>
    </div>
  );
}

/** Home overview: greeting plus loading placeholders (no content is designed yet). */
export function HomeSkeleton() {
  return (
    <div className="px-5 pb-16 pt-[30px] sm:pl-[34px] sm:pr-10">
      <h1 className="text-[28px] font-semibold leading-[34px] tracking-[-0.02em]">
        Good afternoon, Aanya
      </h1>
      <p className="mt-[14px] text-[15px] text-[#666]">Here’s what’s happening with your page today.</p>
      <div className="mt-[24px] grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonStat key={i} />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
        <SkeletonPanel />
        <SkeletonPanel />
      </div>
    </div>
  );
}
