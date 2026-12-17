import { TriangleAlert } from "lucide-react";
import { authSubmit } from "@/components/auth/authStyles";

export function UploadFailedCard({
  onCancel,
  onRetry,
}: {
  onCancel: () => void;
  onRetry: () => void;
}) {
  return (
    <div className="px-6 pb-8 pt-8 sm:px-8">
      <h2
        id="upload-failed-title"
        className="text-center text-[20px] font-bold leading-7 tracking-[-0.02em] text-[#2b2b33]"
      >
        Upload failed
      </h2>
      <p className="mt-[19px] text-center text-[12px] leading-4 text-[#666]">
        Check your connection and try again.
      </p>

      <div className="mt-5 flex aspect-square w-full flex-col items-center justify-center rounded-[12px] bg-[#f0efec]">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white">
          <TriangleAlert size={24} strokeWidth={1.5} className="text-[#2b2b33]" aria-hidden="true" />
        </span>
        <span className="mt-3 text-[14px] font-medium leading-5 text-[#2b2b33]">Upload failed</span>
      </div>

      <div className="mt-5 grid grid-cols-[158fr_206fr] gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-12 cursor-pointer rounded-[8px] text-[14px] font-medium text-[#444] transition-colors hover:bg-[#f4f4f5]"
        >
          Cancel
        </button>
        <button type="button" onClick={onRetry} className={authSubmit}>
          Try Again
        </button>
      </div>
    </div>
  );
}
