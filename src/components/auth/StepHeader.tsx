import { ArrowLeft } from "lucide-react";

/** Back arrow + email pill with Edit, shared by the password and recovery steps. */
export function StepHeader({
  email,
  onBack,
  onEdit,
}: {
  email: string;
  onBack: () => void;
  onEdit: () => void;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onBack}
        aria-label="Back"
        className="flex h-4 w-4 cursor-pointer items-center justify-center text-[#444] hover:text-black"
      >
        <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>

      <div className="mt-6 flex h-[54px] items-center justify-between rounded-[8px] bg-[#f0efec] px-4">
        <span className="truncate text-[16px] text-[#2b2b33]">{email}</span>
        <button
          type="button"
          onClick={onEdit}
          className="ml-3 cursor-pointer text-[15px] font-semibold text-[#111] hover:opacity-70"
        >
          Edit
        </button>
      </div>
    </>
  );
}
