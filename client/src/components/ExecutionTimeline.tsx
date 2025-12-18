import { Calendar, CheckCircle2 } from "lucide-react";

interface TimelineWeekProps {
  week: string;
  focus: string;
  tasks: string[];
}

function TimelineWeek({ week, focus, tasks }: TimelineWeekProps) {
  return (
    <div className="relative border-l-2 border-white/10 pl-8 pb-12 last:pb-0">
      <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary" />
      
      <div className="mb-2 flex flex-col md:flex-row md:items-center md:gap-4">
        <h4 className="font-display text-xl font-bold uppercase text-primary">{week}</h4>
        <span className="rounded bg-white/10 px-2 py-1 font-mono text-xs font-bold uppercase text-white">
          Foco: {focus}
        </span>
      </div>
      
      <ul className="space-y-3">
        {tasks.map((task, i) => (
          <li key={i} className="flex items-start gap-3 text-gray-300">
            <CheckCircle2 size={16} className="mt-1 shrink-0 text-gray-500" />
            <span className="font-mono text-sm">{task}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExecutionTimeline() {
  const weeks = [
    {
      week: "Semana 01",
      focus: "Conteúdo & Alinhamento",
      tasks: [
        "Produção de Conteúdo: Gravar 5 roteiros com personais",
        "Divulgação do App: Post de lançamento + Tutorial nos stories",
        "Reunião Geral: Alinhamento técnico FullBody com personais",
        "Treinamento Vendas: Script de Bioimpedância e Reativação",
        "Configuração da Bioimpedância: Teste de fluxo na recepção"
      ]
    },
    {
      week: "Semana 02",
      focus: "Implementação Técnica",
      tasks: [
        "Início oficial dos treinos FullBody assistidos",
        "Primeira rodada de ligações de reativação (Lista 60+ dias)",
        "Blitz de Bioimpedância: Meta de 20 avaliações experimentais",
        "Feedback loop: Reunião rápida de ajuste com time de vendas"
      ]
    },
    {
      week: "Semana 03",
      focus: "Tração & Comunidade",
      tasks: [
        "Evento 'Sábado da Tribo': Aulão aberto + Café",
        "Lançamento da campanha 'Traga um amigo' (Bio grátis p/ amigo)",
        "Análise de conversão das ligações de reativação",
        "Ajuste de scripts baseado nas objeções reais"
      ]
    },
    {
      week: "Semana 04",
      focus: "Consolidação & Avaliação",
      tasks: [
        "Preparação para Semana da Avaliação (Trimestral)",
        "Fechamento de metas do mês 1",
        "Depoimentos em vídeo dos primeiros resultados FullBody",
        "Planejamento do próximo ciclo de 30 dias"
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 border-b border-white/10 pb-6">
        <Calendar className="text-primary" size={32} />
        <h3 className="font-display text-2xl font-bold uppercase text-white">Cronograma de Execução</h3>
      </div>
      
      <div className="ml-4 mt-8">
        {weeks.map((week, i) => (
          <TimelineWeek key={i} {...week} />
        ))}
      </div>
    </div>
  );
}
