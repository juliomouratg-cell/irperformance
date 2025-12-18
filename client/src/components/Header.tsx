import { Dumbbell } from "lucide-react";

export function Header() {
  return (
    <header className="w-full border-b-4 border-primary bg-background py-8">
      <div className="container flex flex-col items-center justify-center text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center bg-primary text-black">
            <Dumbbell size={40} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-tighter text-white md:text-5xl">
              IR Performance
            </h1>
            <p className="font-mono text-sm font-bold uppercase tracking-widest text-primary">
              Operação Stratos
            </p>
          </div>
        </div>
        <div className="mt-6 md:mt-0">
          <div className="bg-card border-2 border-white/20 p-4 text-right">
            <p className="text-xs font-bold uppercase text-muted-foreground">CEO</p>
            <p className="text-xl font-bold uppercase text-white">Ivan Rabelo</p>
            <p className="text-xs font-bold uppercase text-primary">Lagarto / SE</p>
          </div>
        </div>
      </div>
    </header>
  );
}
