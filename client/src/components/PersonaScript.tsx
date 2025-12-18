import { MessageCircle } from "lucide-react";

interface PersonaScriptProps {
  persona: string;
  description: string;
  script: string;
  keyPoints: string[];
}

export function PersonaScript({ persona, description, script, keyPoints }: PersonaScriptProps) {
  return (
    <div className="border border-white/10 bg-card p-6">
      <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-4">
        <MessageCircle className="text-primary" size={24} />
        <div>
          <h4 className="font-display text-lg font-bold uppercase text-white">{persona}</h4>
          <p className="font-mono text-xs text-gray-400">{description}</p>
        </div>
      </div>

      <div className="mb-6 space-y-3">
        <p className="text-xs font-bold uppercase text-gray-500">Script:</p>
        <div className="rounded bg-black/50 p-4 font-mono text-sm italic text-gray-300">
          "{script}"
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-bold uppercase text-primary">Pontos-Chave:</p>
        <ul className="space-y-2">
          {keyPoints.map((point, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
