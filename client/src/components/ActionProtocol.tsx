import { AlertCircle } from "lucide-react";

interface ActionProtocolProps {
  title: string;
  situation: string;
  steps: Array<{
    step: number;
    action: string;
    detail: string;
  }>;
  warning?: string;
}

export function ActionProtocol({ title, situation, steps, warning }: ActionProtocolProps) {
  return (
    <div className="border border-white/10 bg-card p-6">
      <div className="mb-6">
        <h4 className="mb-2 font-display text-lg font-bold uppercase text-white">{title}</h4>
        <p className="rounded bg-white/5 p-3 font-mono text-sm text-gray-300">
          <strong className="text-primary">Situação:</strong> {situation}
        </p>
      </div>

      <div className="mb-6 space-y-4">
        {steps.map((item) => (
          <div key={item.step} className="flex gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-black font-bold">
              {item.step}
            </div>
            <div className="flex-1">
              <p className="font-mono font-bold text-white">{item.action}</p>
              <p className="mt-1 font-mono text-sm text-gray-400">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {warning && (
        <div className="flex gap-3 rounded border-l-4 border-red-500 bg-red-500/10 p-4">
          <AlertCircle className="shrink-0 text-red-500" size={20} />
          <p className="font-mono text-sm text-red-300">{warning}</p>
        </div>
      )}
    </div>
  );
}
