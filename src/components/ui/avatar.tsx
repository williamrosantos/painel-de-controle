import { cn } from "@/lib/utils";

interface AvatarProps {
  initial: string;
  className?: string;
}

export function Avatar({ initial, className }: AvatarProps) {
  return (
    <div
      className={cn(
        "flex size-10 items-center justify-center rounded-full bg-ink text-sm font-semibold text-canvas",
        className,
      )}
    >
      {initial}
    </div>
  );
}
