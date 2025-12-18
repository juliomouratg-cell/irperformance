import { Video } from "lucide-react";

interface VideoScriptProps {
  title: string;
  target: string;
  hook: string;
  body: string;
  cta: string;
}

export function VideoScript({ title, target, hook, body, cta }: VideoScriptProps) {
  return (
    <div className="border border-white/10 bg-card p-6 transition-all hover:border-primary/50">
      <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-black">
          <Video size={20} />
        </div>
        <div>
          <h4 className="font-display text-lg font-bold uppercase text-white">{title}</h4>
          <p className="font-mono text-xs text-gray-400">Alvo: {target}</p>
        </div>
      </div>
      
      <div className="space-y-4 font-mono text-sm">
        <div>
          <span className="block text-xs font-bold uppercase text-primary">Gancho (0-3s)</span>
          <p className="text-white italic">"{hook}"</p>
        </div>
        <div>
          <span className="block text-xs font-bold uppercase text-primary">Corpo (15-45s)</span>
          <p className="text-gray-300 whitespace-pre-line">{body}</p>
        </div>
        <div>
          <span className="block text-xs font-bold uppercase text-primary">CTA</span>
          <p className="text-white font-bold">"{cta}"</p>
        </div>
      </div>
    </div>
  );
}
