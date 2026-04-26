import { cn } from "@/lib/utils";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-[6px] bg-canvas px-3 py-2 text-sm text-ink shadow-border-light outline-none placeholder:text-gray-400 focus:shadow-focus",
        className,
      )}
      {...props}
    />
  );
}
