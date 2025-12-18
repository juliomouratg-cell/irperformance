import { ActionProtocol } from "@/components/ActionProtocol";
import { ExecutionTimeline } from "@/components/ExecutionTimeline";
import { Header } from "@/components/Header";
import { HighlightSection } from "@/components/HighlightSection";
import { PersonaScript } from "@/components/PersonaScript";
import { PricingTable } from "@/components/PricingTable";
import { StatCard } from "@/components/StatCard";
import { TrainingModule } from "@/components/TrainingModule";
import { VideoScript } from "@/components/VideoScript";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Check, Phone, Target, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black">
      <Header />
      
      <main className="container mx-auto px-4 py-12 md:py-20">
        <Tabs defaultValue="branding" className="w-full space-y-12">
          <div className="w-full">
            <TabsList className="h-auto grid grid-cols-2 gap-2 bg-transparent p-0 w-full md:flex md:flex-wrap md:justify-center md:gap-4">
              <TabsTrigger 
                value="branding" 
                className="border-2 border-white/20 bg-transparent px-4 py-3 font-display text-xs font-bold uppercase tracking-wider text-white transition-all data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-black sm:text-sm md:px-6 md:py-3 md:text-lg"
              >
                Branding
              </TabsTrigger>
              <TabsTrigger 
                value="vendas" 
                className="border-2 border-white/20 bg-transparent px-4 py-3 font-display text-xs font-bold uppercase tracking-wider text-white transition-all data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-black sm:text-sm md:px-6 md:py-3 md:text-lg"
              >
                Vendas
              </TabsTrigger>
              <TabsTrigger 
                value="roteiros" 
                className="border-2 border-white/20 bg-transparent px-4 py-3 font-display text-xs font-bold uppercase tracking-wider text-white transition-all data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-black sm:text-sm md:px-6 md:py-3 md:text-lg"
              >
                Roteiros
              </TabsTrigger>
              <TabsTrigger 
                value="planejamento" 
                className="border-2 border-white/20 bg-transparent px-4 py-3 font-display text-xs font-bold uppercase tracking-wider text-white transition-all data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-black sm:text-sm md:px-6 md:py-3 md:text-lg"
              >
                Planejamento
              </TabsTrigger>
              <TabsTrigger 
                value="treinamento" 
                className="border-2 border-white/20 bg-transparent px-4 py-3 font-display text-xs font-bold uppercase tracking-wider text-white transition-all col-span-2 sm:col-span-1 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-black sm:text-sm md:px-6 md:py-3 md:text-lg"
              >
                Treinamento
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="branding" className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="grid gap-8 md:grid-cols-2">
              <HighlightSection title="Objetivo Estratégico" variant="warning">
                <p className="mb-4">
                  <strong className="text-primary">DIAGNÓSTICO DO PROBLEMA:</strong> A IR tende a parar de captar por osmose devido à chegada das redes de academia.
                </p>
                <p className="mb-4">
                  <strong className="text-primary">MOTIVOS:</strong> O público gosta de novidade + nohall das academias (Smart Fit/Selfit).
                </p>
                <p>
                  <strong className="text-primary">SOLUÇÃO:</strong> A IR entrega <strong className="bg-primary px-1 text-black">COMUNIDADE + FULLBODY</strong>.
                  Fugimos da percepção de "academia padrão" para criar um movimento diferenciado.
                </p>
              </HighlightSection>
              
              <div className="grid gap-4">
                <StatCard 
                  icon={Users} 
                  label="Conceito" 
                  value="Comunidade IR" 
                  subtext="Mais que academia. Uma tribo forte." 
                />
                <StatCard 
                  icon={Activity} 
                  label="Metodologia" 
                  value="FullBody" 
                  subtext="Treino corpo todo por sessão. Resultado real." 
                />
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="border-b-2 border-white/10 pb-4 text-3xl font-bold uppercase text-white">
                Pilares da Comunidade
              </h3>
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  { title: "Corrida Semanal", desc: "Movimento de rua para visibilidade" },
                  { title: "Projeto Verão", desc: "Intensivos sazonais de alta energia" },
                  { title: "Vôlei & Eventos", desc: "Socialização além do treino" },
                  { title: "Bioimpedância", desc: "Análise grátis experimental" },
                  { title: "Comunidade VIP", desc: "Grupo exclusivo WhatsApp" },
                  { title: "FullBody 3x", desc: "Eficiência máxima de tempo" }
                ].map((item, i) => (
                  <div key={i} className="group border border-white/10 bg-card p-6 hover:border-primary/50">
                    <h4 className="mb-2 font-display text-xl font-bold text-white group-hover:text-primary">{item.title}</h4>
                    <p className="font-mono text-sm text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 p-8 md:p-12">
              <h3 className="mb-8 text-center text-3xl font-bold uppercase text-white">
                Estratégia Instagram
              </h3>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="border-l-4 border-primary pl-6">
                  <h4 className="mb-2 text-4xl font-bold text-primary">70%</h4>
                  <p className="font-display text-xl font-bold uppercase text-white">Transformação Real</p>
                  <ul className="mt-4 space-y-2 font-mono text-gray-400">
                    <li>• "De 35% → 25% gordura" (Antes/Depois)</li>
                    <li>• "FullBody 3x/semana = Resultado"</li>
                  </ul>
                </div>
                <div className="border-l-4 border-white/20 pl-6">
                  <h4 className="mb-2 text-4xl font-bold text-white">30%</h4>
                  <p className="font-display text-xl font-bold uppercase text-white">Educacional</p>
                  <ul className="mt-4 space-y-2 font-mono text-gray-400">
                    <li>• "Por que FullBody &gt; Músculos isolados?"</li>
                    <li>• Quebra de mitos de treino</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center border-2 border-dashed border-primary/30 bg-primary/5 p-8 text-center">
              <h3 className="mb-4 text-2xl font-bold uppercase text-primary">CEO Action</h3>
              <p className="max-w-2xl font-mono text-lg text-white">
                Aprovar narrativa "Comunidade IR + FullBody". Marketing executa visual imediatamente.
                Garantir alinhamento total da equipe com a nova linguagem.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="vendas" className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="grid gap-8 md:grid-cols-2">
              <HighlightSection title="Pilares da Bioimpedância" variant="warning">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black font-bold text-primary">1</span>
                    <p>Conversão Imediata (Experimental)</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black font-bold text-primary">2</span>
                    <p>Retenção Visual (Acompanhamento)</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black font-bold text-primary">3</span>
                    <p>Diferencial vs Redes (Tecnologia)</p>
                  </div>
                </div>
              </HighlightSection>

              <div className="flex flex-col justify-center space-y-6 border border-white/10 bg-card p-8">
                <h3 className="text-2xl font-bold uppercase text-white">Psicologia da Venda</h3>
                <p className="font-mono text-gray-400">
                  <strong className="text-white">PROBLEMA:</strong> "Peso 80kg" não motiva ninguém.<br/><br/>
                  <strong className="text-primary">SOLUÇÃO:</strong> "32% gordura, 45kg massa magra → meta 25% em 90 dias".<br/><br/>
                  <strong className="text-white">IKEA EFFECT:</strong> O aluno investe emocionalmente na meta construída.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold uppercase text-white">Tabela Tarifária Estratégica</h3>
              <PricingTable />
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold uppercase text-white">Script Vendedor</h3>
                <div className="relative border-l-4 border-primary bg-white/5 p-8 italic text-gray-300">
                  "Seu baseline: 32% gordura → meta 25% em 90 dias com FullBody 3x/semana. Assina que te acompanho + comunidade corrida. Redes medem SÓ peso. Aqui você vê resultado REAL."
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Phone className="text-primary" />
                  <h3 className="text-2xl font-bold uppercase text-white">Reativação Alunos</h3>
                </div>
                <div className="border border-white/10 bg-card p-6">
                  <h4 className="mb-4 font-display text-lg font-bold text-primary">Estratégia 60+ Dias (Cancelados/Travados)</h4>
                  <div className="mb-4 space-y-2 font-mono text-sm text-gray-300">
                    <p><strong className="text-white">Oferta Irresistível:</strong> Retorno no Plano Trimestral com <span className="bg-primary px-1 text-black">50% OFF na 1ª mensalidade</span>.</p>
                    <p><strong className="text-white">Objetivo:</strong> Tirar o aluno da concorrência ou reativar o sedentário.</p>
                  </div>
                  <div className="mt-4 border-t border-white/10 pt-4">
                    <p className="mb-2 text-xs font-bold uppercase text-gray-500">Script de Ligação:</p>
                    <p className="italic text-white">
                      "Oi [Nome], aqui é da IR. Vi que faz 60 dias que você parou. Estamos com uma nova Comunidade e metodologia FullBody. Quero te dar 50% de desconto no primeiro mês pra você voltar e testar nossa nova fase. Topa recomeçar hoje?"
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="roteiros" className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="mb-8 text-center">
              <h3 className="text-3xl font-bold uppercase text-white">Roteiros para Personais</h3>
              <p className="mt-2 font-mono text-gray-400">5 Scripts prontos para gravação imediata</p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <VideoScript 
                title="FullBody & Resultados"
                target="Alunos que querem rapidez"
                hook="Você ainda treina um músculo por dia? Pare agora."
                body={`A ciência mostra: treinar o corpo todo 3x na semana gera mais resultado metabólico do que dividir o treino.\n\nAqui na IR, nosso método FullBody queima gordura por até 48h pós-treino. Menos dias na academia, mais resultado no espelho.`}
                cta="Vem testar o método na prática."
              />
              
              <VideoScript 
                title="Mito do Alongamento"
                target="Quebra de padrão / Autoridade"
                hook="Te contaram que precisa alongar antes de treinar? Mentira."
                body={`Alongamento estático antes da força diminui sua potência e aumenta risco de lesão. O que você precisa é de AQUECIMENTO ARTICULAR.\n\nNa IR a gente prepara seu corpo pra guerra, não pra dormir. Treino inteligente é treino seguro.`}
                cta="Treine com quem estuda de verdade."
              />
              
              <VideoScript 
                title="Novo App IR Online"
                target="Modernidade / Acompanhamento"
                hook="Seu treino agora cabe no bolso. Literalmente."
                body={`Chega de ficha de papel amassada. A IR Performance agora tem App exclusivo.\n\nSeu treino, seus vídeos explicativos, seu histórico de carga e sua evolução na palma da mão. Tecnologia de ponta pra sua performance.`}
                cta="Baixe agora e acesse seu treino."
              />
              
              <VideoScript 
                title="Bioimpedância Real"
                target="Foco em métricas"
                hook="A balança da sua casa está mentindo pra você."
                body={`Peso não é nada. Composição corporal é tudo. Você pode pesar o mesmo e estar muito mais magro.\n\nNossa bioimpedância mostra gordura visceral, massa magra e idade metabólica. Pare de chutar e comece a medir.`}
                cta="Agende sua bioimpedância grátis."
              />
              
              <VideoScript 
                title="Comunidade IR"
                target="Pertencimento"
                hook="Academia não precisa ser um lugar solitário."
                body={`Aqui na IR a gente corre junto, treina junto e evolui junto. Não é só sobre levantar peso, é sobre fazer parte de uma tribo que te puxa pra cima.\n\nSábado tem aulão e café. Você não é só um número na catraca.`}
                cta="Entre para a Comunidade IR."
              />
            </div>
          </TabsContent>

          <TabsContent value="planejamento" className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <ExecutionTimeline />
            
            <div className="border-t-4 border-primary bg-card p-8">
              <h3 className="mb-6 text-center text-2xl font-bold uppercase text-white">
                Checklist de Execução Imediata
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center gap-3 text-red-500">
                  <Target size={20} />
                  <span className="font-mono font-bold uppercase">Definir Responsável Bioimpedância</span>
                </div>
                <div className="flex items-center gap-3 text-red-500">
                  <Target size={20} />
                  <span className="font-mono font-bold uppercase">Definir Data Reunião Personais + Vendas</span>
                </div>
                <div className="flex items-center gap-3 text-red-500">
                  <Target size={20} />
                  <span className="font-mono font-bold uppercase">Definir Início de Fato do Planejamento</span>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="treinamento" className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="mb-8 text-center">
              <h3 className="text-3xl font-bold uppercase text-white">Treinamento Presencial</h3>
              <p className="mt-2 font-mono text-gray-400">2 Dias | 1 Dia Cada Módulo | Conteúdo Prático & Scripts</p>
            </div>

            <TrainingModule
              moduleNumber="1"
              instructor="Ivan"
              topics={[
                "Contexto: Smart Fit/Selfit vs IR",
                "Diferenciação por Comunidade",
                "Personas Detalhadas (Perfil do Cliente)",
                "FullBody como Pilar Técnico",
                "Bioimpedância como Gatilho de Conversão"
              ]}
            >
              <div className="space-y-6">
                <div>
                  <h5 className="mb-3 font-display text-lg font-bold uppercase text-white">Contexto Competitivo</h5>
                  <div className="space-y-2 rounded bg-white/5 p-4 font-mono text-sm text-gray-300">
                    <p><strong className="text-primary">Smart Fit/Selfit:</strong> Nohall, novidade, ambiente moderno, preço competitivo.</p>
                    <p><strong className="text-primary">IR Performance:</strong> Comunidade, resultados reais, metodologia FullBody, bioimpedância.</p>
                  </div>
                </div>

                <div>
                  <h5 className="mb-3 font-display text-lg font-bold uppercase text-white">Personas Alvo</h5>
                  <div className="grid gap-3 md:grid-cols-2">
                    {[
                      { name: "Transformador", desc: "Busca resultado rápido, mede progresso" },
                      { name: "Comunitário", desc: "Quer fazer parte de algo maior" },
                      { name: "Pragmático", desc: "Pouco tempo, máximo resultado" },
                      { name: "Aspiracional", desc: "Quer ser como alguém que veja na IR" }
                    ].map((p, i) => (
                      <div key={i} className="rounded border border-primary/30 bg-primary/5 p-3">
                        <p className="font-bold text-white">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="mb-3 font-display text-lg font-bold uppercase text-white">FullBody: Por Que Funciona</h5>
                  <ul className="space-y-2 font-mono text-sm text-gray-300">
                    <li>• Maior gasto calórico por sessão (EPOC 48h)</li>
                    <li>• Menos tempo em academia = mais aderência</li>
                    <li>• Resultados visíveis em 30 dias</li>
                    <li>• Quebra mito "peito 2ª, costas 4ª"</li>
                  </ul>
                </div>

                <div>
                  <h5 className="mb-3 font-display text-lg font-bold uppercase text-white">Bioimpedância: Gatilho Psicológico</h5>
                  <div className="rounded bg-white/5 p-4 font-mono text-sm text-gray-300">
                    <p className="mb-2"><strong className="text-primary">Problema:</strong> "Peso 80kg" não motiva.</p>
                    <p><strong className="text-primary">Solução:</strong> "32% gordura, 45kg magra, metabolismo 1800kcal → meta 25% em 90 dias".</p>
                    <p className="mt-2 text-xs text-gray-400">IKEA Effect: O aluno investe emocionalmente na meta construída.</p>
                  </div>
                </div>
              </div>
            </TrainingModule>

            <TrainingModule
              moduleNumber="2"
              instructor="Julio"
              topics={[
                "Funil Invertido: Pergunta Diagnóstica",
                "3 Scripts por Persona (Ex-aluno / Novo Lead)",
                "Protocolo: Sinais de Cancelamento",
                "Script Evitar Cancelamento",
                "Script Reverter Trancamento",
                "Base Ex-alunos 60+: Contato + Oferta"
              ]}
            >
              <div className="space-y-8">
                <div>
                  <h5 className="mb-4 font-display text-lg font-bold uppercase text-white">Funil Invertido: Diagnóstico</h5>
                  <div className="rounded bg-white/5 p-4 font-mono text-sm text-gray-300">
                    <p className="mb-2"><strong className="text-primary">Pergunta Chave:</strong></p>
                    <p className="italic">"Qual é seu maior desafio com academia agora?"</p>
                    <p className="mt-3 text-xs text-gray-400">Escuta ativa → Identifica real dor → Oferece solução específica.</p>
                  </div>
                </div>

                <div>
                  <h5 className="mb-4 font-display text-lg font-bold uppercase text-white">Scripts por Persona</h5>
                  <div className="grid gap-4 md:grid-cols-2">
                    <PersonaScript
                      persona="Ex-Aluno (Cancelou há 60+ dias)"
                      description="Estava na IR, saiu para rede ou parou"
                      script="Oi [Nome], aqui é da IR. Vi que faz 60 dias que você parou. Estamos com uma nova Comunidade e metodologia FullBody. Quero te dar 50% de desconto no primeiro mês pra você voltar e testar nossa nova fase. Topa recomeçar hoje?"
                      keyPoints={[
                        "Reconhecer que saiu",
                        "Mostrar que mudou (Comunidade + FullBody)",
                        "Oferta irresistível (50% OFF)",
                        "Urgência: Hoje"
                      ]}
                    />
                    <PersonaScript
                      persona="Novo Lead (Primeiro contato)"
                      description="Nunca foi na IR, vem de rede ou indicação"
                      script="Oi [Nome], você foi indicado por [Indicador]. Aqui na IR a gente faz diferente: comunidade forte + treino FullBody que gera resultado em 30 dias. Quer vir testar uma aula grátis e fazer uma bioimpedância pra ver seu baseline?"
                      keyPoints={[
                        "Usar indicação como credibilidade",
                        "Destacar diferencial (Comunidade + FullBody)",
                        "Prometer resultado (30 dias)",
                        "Oferta clara (Aula + Bio grátis)"
                      ]}
                    />
                    <PersonaScript
                      persona="Trancado (Parou mas não cancelou)"
                      description="Mantém vínculo, quer voltar em breve"
                      script="Oi [Nome], tudo bem? Vi que você está trancado. Estamos com uma semana especial pra quem quer reativar: primeira semana grátis + bioimpedância. Quer voltar semana que vem?"
                      keyPoints={[
                        "Reconhecer status de trancado",
                        "Oferta de reativação clara",
                        "Facilitar volta (Grátis + Bio)",
                        "Marcar data concreta"
                      ]}
                    />
                    <PersonaScript
                      persona="Insatisfeito (Sinalizou problema)"
                      description="Reclamou, questionou valor ou resultado"
                      script="[Nome], ouvi que você não está 100% satisfeito. Quero entender o que não está funcionando pra você. Pode ser? [Escuta] Entendi. Vou fazer isso: vou colocar você com o personal [Melhor] que trabalha com seu objetivo, e a gente faz uma reavaliação em 2 semanas. Sem custo extra. Topa?"
                      keyPoints={[
                        "Escuta ativa genuína",
                        "Reconhecer problema",
                        "Oferecer solução específica",
                        "Dar chance de melhora"
                      ]}
                    />
                  </div>
                </div>

                <div>
                  <h5 className="mb-4 font-display text-lg font-bold uppercase text-white">Protocolos de Ação</h5>
                  <div className="grid gap-4 md:grid-cols-2">
                    <ActionProtocol
                      title="Sinais de Cancelamento"
                      situation="Aluno começa a faltar, reclama ou questiona valor"
                      steps={[
                        {
                          step: 1,
                          action: "Identificar Sinal",
                          detail: "Falta 2 semanas seguidas, reclama na recepção ou não renova"
                        },
                        {
                          step: 2,
                          action: "Contato Imediato",
                          detail: "Ligar ou chamar no WhatsApp no mesmo dia"
                        },
                        {
                          step: 3,
                          action: "Escuta Ativa",
                          detail: "Perguntar: 'O que não está funcionando pra você?'"
                        },
                        {
                          step: 4,
                          action: "Oferecer Solução",
                          detail: "Trocar personal, mudar horário, ou dar desconto"
                        }
                      ]}
                      warning="Se não agir em 48h, o aluno vai cancelar. Tempo é crítico."
                    />
                    <ActionProtocol
                      title="Evitar Cancelamento"
                      situation="Aluno quer cancelar (já sinalizou insatisfação)"
                      steps={[
                        {
                          step: 1,
                          action: "Não Deixar Sair",
                          detail: "Ofereça pausa (trancamento) antes de cancelamento"
                        },
                        {
                          step: 2,
                          action: "Diagnóstico Rápido",
                          detail: "'Qual é o maior problema? Posso resolver em 48h?'"
                        },
                        {
                          step: 3,
                          action: "Oferta Irresistível",
                          detail: "50% OFF próximo mês OU 1 mês grátis com novo personal"
                        },
                        {
                          step: 4,
                          action: "Reativar em 30 dias",
                          detail: "Agendar check-in: 'Vamos ver se melhorou?'"
                        }
                      ]}
                      warning="Cancelamento é perda de receita + custo de reativação. Previna."
                    />
                    <ActionProtocol
                      title="Reverter Trancamento"
                      situation="Aluno está trancado e quer voltar"
                      steps={[
                        {
                          step: 1,
                          action: "Receber Contato",
                          detail: "Aluno liga ou manda mensagem querendo reativar"
                        },
                        {
                          step: 2,
                          action: "Oferta de Volta",
                          detail: "Primeira semana grátis + bioimpedância nova"
                        },
                        {
                          step: 3,
                          action: "Marcar Data",
                          detail: "Agendar primeira aula no mesmo dia se possível"
                        },
                        {
                          step: 4,
                          action: "Welcome Back",
                          detail: "Recepção calorosa, apresentar novidades (FullBody, App, Comunidade)"
                        }
                      ]}
                      warning="Aluno trancado é quase venda fechada. Facilite a volta."
                    />
                  </div>
                </div>
              </div>
            </TrainingModule>
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t border-white/10 bg-black py-8 text-center md:py-12">
        <p className="font-mono text-xs text-gray-600 md:text-sm">
          IR PERFORMANCE STRATOS © 2025
        </p>
      </footer>
    </div>
  );
}
