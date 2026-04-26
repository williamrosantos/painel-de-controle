import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost" | "pill";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-[6px] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:shadow-focus",
        variant === "primary" &&
          "bg-ink px-4 py-2 text-canvas hover:bg-gray-600",
        variant === "ghost" &&
          "bg-canvas px-4 py-2 text-ink shadow-border-light hover:bg-gray-50",
        variant === "pill" &&
          "rounded-pill bg-badge-bg px-2.5 py-0.5 text-xs text-badge-text",
        className,
      )}
      {...props}
    />
  );
}
