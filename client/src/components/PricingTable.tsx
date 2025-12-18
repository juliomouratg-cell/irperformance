import { Check, X } from "lucide-react";

export function PricingTable() {
  return (
    <div className="w-full overflow-hidden border-2 border-white/10 bg-card">
      <div className="grid grid-cols-4 border-b-2 border-white/10 bg-white/5 p-4 font-mono text-sm font-bold uppercase tracking-wider text-primary md:text-base">
        <div className="col-span-1">Plano</div>
        <div className="col-span-1 text-center">Experimental</div>
        <div className="col-span-1 text-center">Mensal</div>
        <div className="col-span-1 text-center">Anual</div>
      </div>
      
      <div className="grid grid-cols-4 items-center p-6 transition-colors hover:bg-white/5">
        <div className="col-span-1 font-bold uppercase text-white">Bioimpedância</div>
        <div className="col-span-1 flex flex-col items-center justify-center text-center">
          <span className="text-lg font-bold text-primary">1x GRÁTIS</span>
        </div>
        <div className="col-span-1 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-gray-400">R$9,99</span>
          <span className="text-xs text-gray-500">/sessão</span>
        </div>
        <div className="col-span-1 flex flex-col items-center justify-center text-center">
          <span className="text-lg font-bold text-primary">GRÁTIS 3x</span>
          <span className="text-xs text-gray-400">A cada 3 meses</span>
        </div>
      </div>
      
      <div className="border-t border-white/10 bg-primary/10 p-4 text-center font-mono text-sm text-primary">
        <span className="mr-2 font-bold">SEMANA DA AVALIAÇÃO:</span>
        1ª semana de cada trimestre focada em avaliações (Grátis p/ Anual, Pago p/ Mensal)
      </div>
    </div>
  );
}
