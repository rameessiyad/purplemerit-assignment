import { TriangleAlert } from "lucide-react";

export function FieldError({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <p
      id={id}
      role="alert"
      className={`flex items-start gap-1.5 text-[12px] leading-4 text-[#d12f2f] ${className}`}
    >
      <TriangleAlert size={13} strokeWidth={1.5} className="mt-[1.5px] shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
