import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  subtext?: string;
}

export function StatCard({ icon: Icon, label, value, subtext }: StatCardProps) {
  return (
    <div className="group relative flex flex-col justify-between border-2 border-white/10 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_30px_-10px_rgba(255,215,0,0.3)]">
      <div className="mb-4 flex items-start justify-between">
        <div className="rounded-full bg-white/5 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-black">
          <Icon size={24} />
        </div>
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
      </div>
      
      <div>
        <h3 className="text-3xl font-bold text-white md:text-4xl">{value}</h3>
        {subtext && (
          <p className="mt-2 font-mono text-sm text-gray-400">{subtext}</p>
        )}
      </div>
    </div>
  );
}
