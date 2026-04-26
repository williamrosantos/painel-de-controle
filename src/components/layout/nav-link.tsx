"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export function NavLink({ href, children, icon }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2.5 rounded-[6px] px-3 py-2 text-sm transition-colors",
        isActive
          ? "bg-gray-50 font-semibold text-ink shadow-border"
          : "font-medium text-gray-600 hover:bg-gray-50 hover:text-ink",
      )}
    >
      {icon && <span className="size-4 shrink-0">{icon}</span>}
      {children}
    </Link>
  );
}
