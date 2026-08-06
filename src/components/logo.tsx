import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("group flex items-center gap-2.5", className)}>
      <span className="bg-brand-gradient flex size-9 items-center justify-center rounded-xl text-base font-bold text-white shadow-lg shadow-primary/25 transition-transform group-hover:scale-105">
        Lf
      </span>
      <span className="text-lg font-bold tracking-tight">
        Lingua<span className="text-gradient">Flow</span>
      </span>
    </Link>
  );
}
