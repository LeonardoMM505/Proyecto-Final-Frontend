import React from "react";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "secondary" | "outline";
};

export function Badge({
  className = "",
  variant = "default",
  ...props
}: BadgeProps) {
  const styles =
    variant === "secondary"
      ? "bg-slate-200 text-slate-800"
      : variant === "outline"
      ? "border border-slate-300 text-slate-800"
      : "bg-slate-900 text-white";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles} ${className}`}
      {...props}
    />
  );
}