import { Users } from "lucide-react";
import { ReactNode } from "react";

interface TrainingModuleProps {
  moduleNumber: string;
  instructor: string;
  topics: string[];
  children: ReactNode;
}

export function TrainingModule({ moduleNumber, instructor, topics, children }: TrainingModuleProps) {
  return (
    <div className="space-y-6 border-l-4 border-primary bg-card p-8">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-black font-bold text-lg">
          {moduleNumber}
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold uppercase text-white">Módulo {moduleNumber}</h3>
          <p className="font-mono text-sm font-bold text-primary">Instrutor: {instructor}</p>
        </div>
      </div>

      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase text-gray-500">Tópicos Abordados:</p>
        <div className="grid gap-2 md:grid-cols-2">
          {topics.map((topic, i) => (
            <div key={i} className="flex items-start gap-2 rounded bg-white/5 p-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
              <span className="font-mono text-sm text-gray-300">{topic}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10 pt-6">
        {children}
      </div>
    </div>
  );
}
