import { cn } from "@/lib/utils";

type StatusPillProps = {
  label: string;
  tone?: "success" | "warning" | "info" | "neutral";
};

const toneStyles: Record<NonNullable<StatusPillProps["tone"]>, string> = {
  success: "bg-emerald-100 text-emerald-700",
  warning: "bg-amber-100 text-amber-700",
  info: "bg-blue-100 text-blue-700",
  neutral: "bg-slate-100 text-slate-600",
};

export default function StatusPill({
  label,
  tone = "neutral",
}: StatusPillProps) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide",
        toneStyles[tone],
      )}
    >
      {label}
    </span>
  );
}
