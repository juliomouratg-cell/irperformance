import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface HighlightSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "warning";
}

export function HighlightSection({ title, children, className, variant = "default" }: HighlightSectionProps) {
  return (
    <div className={cn("relative overflow-hidden border-l-8 bg-card p-8 md:p-12", 
      variant === "warning" ? "border-primary" : "border-white",
      className
    )}>
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 blur-3xl" />
      
      <h2 className="mb-6 text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      
      <div className="relative z-10 font-mono text-lg leading-relaxed text-gray-300">
        {children}
      </div>
    </div>
  );
}
