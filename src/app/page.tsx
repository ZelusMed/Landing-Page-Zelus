"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { NumberTicker } from "@/components/ui/number-ticker";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern";
import { RetroGrid } from "@/components/ui/retro-grid";

import { Marquee } from "@/components/ui/marquee";
import { MagicCard } from "@/components/ui/magic-card";
import { TextReveal } from "@/components/ui/text-reveal";
import { WordRotate } from "@/components/ui/word-rotate";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Ripple } from "@/components/ui/ripple";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";

import { cn } from "@/lib/utils";

const reviews = [
  {
    name: "Dr. Marcelo Almeida",
    username: "@clinicaalmeida",
    body: "Tivemos um aumento significativo na nossa taxa de agendamento e o comparecimento aos procedimentos explodiu.",
  },
  {
    name: "Dra. Laíza Mendes",
    username: "@dralaiza",
    body: "Atendimento e iniciativas impecáveis! A Zelus mudou completamente a dinâmica da recepção. Nossa equipe foca só no essencial agora.",
  },
  {
    name: "Rafael Cardoso",
    username: "@gestaoclinica",
    body: "Pessoas que entregam muito mais do que prometem. A IA da Zelus conseguiu recuperar leads que já dávamos como perdidos.",
  },
  {
    name: "Dra. Daniela Viana",
    username: "@daniviana.med",
    body: "Eu endosso e indico de olhos fechados! Fiquei extremamente satisfeita com o ROI já no primeiro mês.",
  },
  {
    name: "Dr. Thiago Borges",
    username: "@borgesclinica",
    body: "Antes perdíamos 40% dos leads. A Zelus praticamente zerou esse número. O retorno financeiro foi absurdo.",
  },
  {
    name: "Dra. Camila Reis",
    username: "@dracamilareis",
    body: "Minha recepcionista agora foca no presencial enquanto a IA cuida de todo o WhatsApp. O atendimento ficou excelente.",
  },
];

const features = [
  {
    title: "Atendimento humanizado e natural",
    description: "Nada de bots engessados. O agente entende contexto, conversa com naturalidade e responde com agilidade, como um humano faria.",
    icon: <span className="text-2xl leading-none" role="img" aria-label="chat">💬</span>,
  },
  {
    title: "Lembretes automáticos",
    description: "Você e seu paciente recebem lembretes automáticos da consulta quando agendada, remarcada ou cancelada. Reduza faltas imediatamente.",
    icon: <span className="text-2xl leading-none" role="img" aria-label="calendar">📅</span>,
  },
  {
    title: "Ouve áudios e vê imagens",
    description: "A IA transcrita áudios e interpreta imagens enviadas pelo paciente, garantindo que nenhuma informação seja perdida.",
    icon: <span className="text-2xl leading-none" role="img" aria-label="headphones">🎧</span>,
  },
  {
    title: "Relatórios e métricas em tempo real",
    description: "Dashboard completo com taxas de conversão, tempos de resposta e volume de atendimentos. Decisões baseadas em dados.",
    icon: <span className="text-2xl leading-none" role="img" aria-label="chart">📊</span>,
  },
];

const stepFeatures = [
  { step: "01", title: "Entende", desc: "A inteligência coleta os dados de saúde e as intenções reais do paciente." },
  { step: "02", title: "Conecta", desc: "Aborda os pacientes de maneira natural pelo WhatsApp em até 3 segundos." },
  { step: "03", title: "Ajuda", desc: "Tira todas as dúvidas frequentes e acolhe o paciente de forma empática." },
  { step: "04", title: "Vende", desc: "Finaliza o agendamento confirmando horários e dados de pagamento em tempo real." }
];

const ReviewCard = ({
  name,
  username,
  body,
}: {
  img?: string;
  name: string;
  username: string;
  body: string;
}) => {
  return (
    <figure
      className={cn(
        "relative w-72 cursor-pointer overflow-hidden rounded-2xl border p-6",
        "border-zinc-200 bg-white/50 hover:bg-white/80 transition-all",
        "dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
      )}
    >
      <div className="flex flex-row items-center gap-3">
        <div className="flex flex-col">
          <figcaption className="text-sm font-semibold font-display tracking-tight text-foreground dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs text-muted-foreground">{username}</p>
        </div>
      </div>
      <blockquote className="mt-4 text-sm font-medium leading-relaxed dark:text-zinc-300">{body}</blockquote>
    </figure>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen relative bg-background overflow-hidden selection:bg-primary/20">

      {/* NAVEGAÇÃO */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 lg:px-12 flex items-center justify-between bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md border-b border-zinc-200/50 dark:border-white/10">
        <div className="flex items-center gap-2">
          <Image src="/logo-zelus.png" alt="Zelus" width={140} height={40} className="h-9 w-auto" priority />
        </div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-foreground/80">
          <a href="#como-funciona" className="hover:text-primary transition-colors">Como funciona</a>
          <a href="#resultados" className="hover:text-primary transition-colors">Resultados</a>
          <a href="#depoimentos" className="hover:text-primary transition-colors">Case de Sucesso</a>
        </div>
        <ShimmerButton className="shadow-xl" background="#008959" onClick={() => window.open('#', '_blank')}>
          <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white z-10">
            Começar Agora
          </span>
        </ShimmerButton>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden px-6 lg:px-12 flex flex-col items-center justify-center text-center">
        <InteractiveGridPattern
          width={40}
          height={40}
          className={cn(
            "[mask-image:radial-gradient(800px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[150%] skew-y-12 opacity-30 dark:opacity-20"
          )}
          squares={[20, 20]}
          squaresClassName="hover:fill-primary/20"
        />

        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 backdrop-blur-sm">
          <span className="text-base mr-2" role="img" aria-label="sparkles">✨</span>
          <AnimatedShinyText shimmerWidth={150}>Faça como dezenas de clínicas</AnimatedShinyText>
        </div>

        <h1 className="font-display max-w-5xl text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
          <WordRotate
            words={[
              "Aumente o comparecimento",
              "Aumente suas vendas",
              "Melhore o atendimento",
              "Atenda mais rápido"
            ]}
            duration={3000}
            motionProps={{
              initial: { opacity: 0, filter: "blur(8px)" },
              animate: { opacity: 1, filter: "blur(0px)" },
              exit: { opacity: 0, filter: "blur(8px)" },
              transition: { duration: 0.5, ease: "easeInOut" }
            }}
            className="text-center block text-foreground px-4 xl:px-0"
          />
          <span className="block mt-1 sm:mt-2">
            com a <span className="bg-gradient-to-r from-emerald-400 via-primary to-emerald-600 dark:from-emerald-300 dark:via-primary dark:to-emerald-500 text-transparent bg-clip-text relative inline-block drop-shadow-sm">Zelus</span>
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg md:text-xl text-muted-foreground font-medium animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 text-balance">
          Agenda, remarca, cancela, envia lembretes e responde pacientes 24h por dia. Tudo isso direto do seu WhatsApp.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
          <ShimmerButton background="#008959" className="h-14 px-8 text-base">
            <span className="whitespace-pre-wrap text-center font-medium leading-none tracking-tight text-white flex items-center gap-2">
              Transformar minha recepção
              <span className="text-xl leading-none">👉</span>
            </span>
          </ShimmerButton>
          <Button variant="outline" size="lg" className="h-14 px-8 text-base font-medium rounded-full border-zinc-300 dark:border-zinc-800">
            Ver como funciona
          </Button>
        </div>

        <div className="mt-16 text-sm font-semibold text-muted-foreground uppercase tracking-widest flex items-center gap-4 before:h-px before:flex-1 before:bg-zinc-200 after:h-px after:flex-1 after:bg-zinc-200 dark:before:bg-zinc-800 dark:after:bg-zinc-800 w-full max-w-sm">
          Apoiado por líderes
        </div>
        <div className="mt-6 w-full max-w-3xl opacity-50 contrast-0 filter">
          <Marquee pauseOnHover className="[--duration:20s]">
            <div className="mx-6 text-xl font-display font-bold">+80 AGENTES ATIVOS</div>
            <div className="mx-6 text-xl font-display font-bold">24H FUNCIONANDO</div>
            <div className="mx-6 text-xl font-display font-bold">REDUÇÃO DE 70% EM FALTAS</div>
            <div className="mx-6 text-xl font-display font-bold">AGENDAMENTOS INCREMENTADOS</div>
            <div className="mx-6 text-xl font-display font-bold">ATENDIMENTO HUMANO</div>
          </Marquee>
        </div>
      </section>

      {/* RESULTS COMPARISON SECTION */}
      <section id="resultados" className="relative py-24 bg-zinc-50 dark:bg-zinc-900 border-y border-zinc-200/50 dark:border-white/5 overflow-hidden">
        <DotPattern className="opacity-30 dark:opacity-20" width={24} height={24} cx={1} cy={1} cr={0.8} />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Resultados Reais
            </h2>
            <p className="text-xl text-muted-foreground font-medium text-balance max-w-3xl mx-auto">
              Recepções que usam Zelus faturam <strong className="text-primary font-bold">2.2x mais</strong> que a média. Pare de competir apenas com habilidades manuais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <MagicCard gradientColor="rgba(0,137,89,0.1)" className="p-8 shadow-sm rounded-3xl dark:bg-black/40">
              <div className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">Conversão Explosiva</div>
              <div className="text-5xl font-display font-bold text-foreground mb-4">+<NumberTicker value={250} />%</div>
              <p className="text-xl font-bold mb-2">3x mais vendas fechadas</p>
              <p className="text-base text-muted-foreground">Leads qualificados + recepção focada.</p>
            </MagicCard>

            <MagicCard gradientColor="rgba(0,137,89,0.1)" className="p-8 shadow-sm rounded-3xl dark:bg-black/40">
              <div className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">Faturamento Garantido</div>
              <div className="text-5xl font-display font-bold text-foreground mb-4">+<NumberTicker value={30} />k<span className="text-3xl text-muted-foreground">/mês</span></div>
              <p className="text-xl font-bold mb-2">70% menos faltas</p>
              <p className="text-base text-muted-foreground">Agendamento com pagamento antecipado em um funil inteligente.</p>
            </MagicCard>

            <MagicCard gradientColor="rgba(0,137,89,0.1)" className="p-8 shadow-sm rounded-3xl dark:bg-black/40">
              <div className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">Sem perdas</div>
              <div className="text-5xl font-display font-bold text-foreground mb-4">24/7</div>
              <p className="text-xl font-bold mb-2">Resposta em 3 segundos</p>
              <p className="text-base text-muted-foreground">Nunca mais perca um lead por demora na resposta no WhatsApp.</p>
            </MagicCard>

            <MagicCard gradientColor="rgba(0,137,89,0.1)" className="p-8 shadow-sm rounded-3xl dark:bg-black/40">
              <div className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">Desempenho</div>
              <div className="text-5xl font-display font-bold text-foreground mb-4">+<NumberTicker value={100} />%</div>
              <p className="text-xl font-bold mb-2">Recepção 2x mais produtiva</p>
              <p className="text-base text-muted-foreground">Foca apenas em leads quentes pré-qualificados pela IA.</p>
            </MagicCard>

            <MagicCard gradientColor="rgba(0,137,89,0.1)" className="p-8 shadow-sm rounded-3xl dark:bg-black/40">
              <div className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">Recorrência</div>
              <div className="text-4xl font-display font-bold text-foreground mb-4">Infinita</div>
              <p className="text-xl font-bold mb-2">Follow-up automatizado</p>
              <p className="text-base text-muted-foreground">Todos os pacientes nutridos sem nenhum esforço manual.</p>
            </MagicCard>

            <MagicCard gradientColor="rgba(0,137,89,0.1)" className="p-8 shadow-sm rounded-3xl dark:bg-black/40">
              <div className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">Agilidade</div>
              <div className="text-5xl font-display font-bold text-foreground mb-4"><NumberTicker value={10} /> dias</div>
              <p className="text-xl font-bold mb-2">Rápida implementação</p>
              <p className="text-base text-muted-foreground">Sua recepção turbinada e com um novo funil em até 10 dias úteis.</p>
            </MagicCard>
          </div>

          {/* TABLE COMPARISON */}
          <div className="bg-white dark:bg-black border border-zinc-200 dark:border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-sm relative overflow-hidden">

            <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-r from-transparent to-primary/5 pointer-events-none" />

            <h3 className="font-display text-3xl font-bold mb-10 text-center">Sua recepção antes vs depois da Zelus</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">

              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-full font-semibold text-muted-foreground mb-4">
                  Receção Tradicional
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4 text-muted-foreground"><span className="text-xl leading-none mt-1 shrink-0" role="img" aria-label="clock">⏱️</span> <span className="text-lg"><strong>200 leads chegam</strong> no WhatsApp</span></li>
                  <li className="flex items-start gap-4 text-destructive"><span className="text-xl leading-none mt-1 shrink-0" role="img" aria-label="clock">⏱️</span> <span className="text-lg"><strong>80 leads perdidos</strong> por demora na resposta</span></li>
                  <li className="flex items-start gap-4 text-muted-foreground"><span className="text-xl leading-none mt-1 shrink-0" role="img" aria-label="clock">⏱️</span> <span className="text-lg">120 atendidos manualmente (exaustivo)</span></li>
                  <li className="flex items-start gap-4 text-muted-foreground"><span className="text-xl leading-none mt-1 shrink-0" role="img" aria-label="clock">⏱️</span> <span className="text-lg">30 agendamentos sem garantia</span></li>
                  <li className="flex items-start gap-4 text-destructive font-semibold"><span className="text-xl leading-none mt-1 shrink-0" role="img" aria-label="clock">⏱️</span> <span className="text-lg">9 faltas (30% de no-show)</span></li>
                  <li className="flex items-start gap-4 text-foreground font-bold text-xl pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    = 21 consultas concluídas
                  </li>
                </ul>
              </div>

              <div className="space-y-6 relative">
                <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full font-bold mb-4 shadow-sm border border-primary/20">
                  <span className="text-base mr-2" role="img" aria-label="sparkles">✨</span>
                  Com Zelus + Sua Recepção
                </div>
                <ul className="space-y-4 block">
                  <li className="flex items-start gap-4 text-foreground font-medium"><span className="text-xl leading-none mt-1 shrink-0" role="img" aria-label="check">✅</span> <span className="text-lg"><strong>200 leads chegam</strong> no WhatsApp</span></li>
                  <li className="flex items-start gap-4 text-foreground font-medium"><span className="text-xl leading-none mt-1 shrink-0" role="img" aria-label="check">✅</span> <span className="text-lg"><strong>200 leads atendidos automaticamente</strong></span></li>
                  <li className="flex items-start gap-4 text-foreground font-medium"><span className="text-xl leading-none mt-1 shrink-0" role="img" aria-label="check">✅</span> <span className="text-lg">80 identificados como alta intenção pela IA</span></li>
                  <li className="flex items-start gap-4 text-foreground font-medium"><span className="text-xl leading-none mt-1 shrink-0" role="img" aria-label="check">✅</span> <span className="text-lg">50 agendamentos confirmados e pagos</span></li>
                  <li className="flex items-start gap-4 text-foreground font-medium"><span className="text-xl leading-none mt-1 shrink-0" role="img" aria-label="check">✅</span> <span className="text-lg">5 faltas apenas (10% de no-show)</span></li>
                  <li className="flex items-start gap-4 text-primary font-bold text-2xl pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    = 45 consultas realizadas
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FLYWHEEL SECTION */}
      <section id="como-funciona" className="relative py-24 overflow-hidden">
        <FlickeringGrid
          className="z-0 absolute inset-0 size-full [mask-image:linear-gradient(to_bottom,transparent,white_20%,white_80%,transparent)] dark:[mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] opacity-40 dark:opacity-20"
          squareSize={4}
          gridGap={6}
          color="#008959"
          maxOpacity={0.5}
          flickerChance={0.1}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-4xl font-bold mb-6">Como o Zelus eleva a sua clínica ao topo</h2>
            <p className="text-lg text-muted-foreground">Nossa Inteligência Artificial funciona através de um ciclo virtuoso de quatro passos poderosos, operando no piloto automático.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stepFeatures.map((step, idx) => (
              <MagicCard key={idx} gradientColor="rgba(0,137,89,0.08)" className="bg-white/60 dark:bg-zinc-900/40 backdrop-blur-md p-8 rounded-3xl border-zinc-200/50 dark:border-zinc-800/50 hover:-translate-y-2 transition-transform duration-300">
                <div className="text-primary font-display font-black text-5xl mb-4 opacity-40">{step.step}</div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </MagicCard>
            ))}
          </div>
        </div>
      </section>

      {/* AFINAL, O QUE É A ZELUS */}
      <section className="relative z-10 w-full bg-zinc-50 dark:bg-black border-y border-zinc-200/50 dark:border-white/5">
        <TextReveal>
          Zelus é a primeira IA de vendas e agendamento 100% autônoma para clínicas médicas. Ela não apenas atende, ela conduz o paciente do primeiro contato até o pagamento do agendamento, 24 horas por dia, 7 dias por semana.
        </TextReveal>
      </section>

      {/* ACOMPANHAMENTO HUMANO E PERSONALIZADO */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/20 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-primary/10 blur-3xl rounded-full pointer-events-none" />

            <div className="flex-1 space-y-6 relative z-10">
              <div className="inline-flex items-center px-4 py-2 bg-primary/20 text-primary rounded-full font-bold mb-4 shadow-sm">
                <span className="text-lg leading-none mr-2" role="img" aria-label="user">👤</span>
                Controle 100% Seu
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                A IA atende, mas você continua no controle das regras.
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Nós configuramos a IA para seguir <strong className="text-foreground">exatamente a sua linguagem e os seus direcionamentos</strong>. Ela não inventa informações e não sai do script. E a qualquer momento, sua equipe pode assumir a conversa no WhatsApp sem interromper a fluidez do atendimento.
              </p>
              <ul className="space-y-4 pt-4">
                <li className="flex items-center gap-3 text-lg font-medium"><span className="text-xl leading-none" role="img" aria-label="check">✅</span> Linguagem personalizada (emoji, gírias, ou formal)</li>
                <li className="flex items-center gap-3 text-lg font-medium"><span className="text-xl leading-none" role="img" aria-label="check">✅</span> Só oferece o que você permite</li>
                <li className="flex items-center gap-3 text-lg font-medium"><span className="text-xl leading-none" role="img" aria-label="check">✅</span> Dashboard com histórico total das conversas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="relative py-24 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200/50 dark:border-white/5 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.05}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(800px_circle_at_left_center,white,transparent)]",
            "absolute inset-0 h-full w-full pointer-events-none"
          )}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">

            <div className="flex-1 space-y-8">
              <h2 className="font-display text-4xl lg:text-5xl font-bold leading-tight">
                Assuma o controle total da sua clínica
              </h2>
              <p className="text-xl text-muted-foreground">
                Seus pacientes recebem valor real. Você entrega com eficiência médica e administrativa máxima, mantendo a experiência acolhedora.
              </p>

              <div className="space-y-6 pt-6">
                {features.map((feat, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      {feat.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{feat.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{feat.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full relative">
              <div className="relative w-full bg-gradient-to-br from-zinc-100 via-zinc-50 to-white dark:from-zinc-900 dark:via-zinc-950 dark:to-black rounded-[3rem] border border-zinc-200/60 dark:border-white/10 shadow-2xl overflow-hidden">
                {/* Decorative glow effects */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/15 blur-3xl rounded-full pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-56 h-56 bg-primary/10 blur-3xl rounded-full pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(0,137,89,0.06),transparent_60%)] pointer-events-none" />

                {/* Phone image — pushed down so bottom is clipped flush by overflow-hidden */}
                <div className="relative z-10 flex justify-center pt-12 px-10 md:pt-16 md:px-14">
                  <div className="w-full max-w-[380px] mb-[-30px]">
                    <Image
                      src="/chat-zelus.png"
                      alt="Conversa real da Zelus no WhatsApp"
                      width={760}
                      height={950}
                      unoptimized
                      className="block w-full h-auto drop-shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* DIFERENCIAÇÃO E SUPORTE */}
      <section className="py-24 bg-white dark:bg-black relative overflow-hidden border-t border-zinc-200/50 dark:border-white/5">
        <RetroGrid className="opacity-20 pointer-events-none" />
        <DotPattern className="opacity-50" width={20} height={20} cx={1} cy={1} cr={1} />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

          {/* BOT VS ZELUS */}
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Esqueça robôs irritantes de "Digite 1"
            </h2>
            <p className="text-xl text-muted-foreground font-medium max-w-3xl mx-auto">
              Sua clínica é premium. O primeiro contato do paciente também deve ser.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
            <div className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/10 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-destructive/50" />
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-destructive">
                <span className="text-2xl leading-none" role="img" aria-label="x">❌</span> Bot Tradicional
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-muted-foreground"><span className="text-xl leading-none shrink-0 mt-0.5" role="img" aria-label="x">❌</span> Frustra o paciente com menus engessados</li>
                <li className="flex items-start gap-3 text-muted-foreground"><span className="text-xl leading-none shrink-0 mt-0.5" role="img" aria-label="x">❌</span> Não entende áudios ou intenções reais</li>
                <li className="flex items-start gap-3 text-muted-foreground"><span className="text-xl leading-none shrink-0 mt-0.5" role="img" aria-label="x">❌</span> Abandona o lead no meio da conversa</li>
                <li className="flex items-start gap-3 text-muted-foreground"><span className="text-xl leading-none shrink-0 mt-0.5" role="img" aria-label="x">❌</span> Foca apenas em tirar dúvidas básicas</li>
              </ul>
            </div>

            <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-3xl p-8 relative overflow-hidden shadow-[0_0_40px_-10px_rgba(0,137,89,0.3)]">
              <div className="absolute top-0 inset-x-0 h-1 bg-primary" />
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-primary">
                <span className="text-2xl leading-none" role="img" aria-label="sparkles">✨</span> O Agente Zelus
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-foreground font-medium"><span className="text-xl leading-none shrink-0 mt-0.5" role="img" aria-label="check">✅</span> Diálogo fluído, adaptável e sempre empático</li>
                <li className="flex items-start gap-3 text-foreground font-medium"><span className="text-xl leading-none shrink-0 mt-0.5" role="img" aria-label="check">✅</span> Ouve áudios e responde com humanidade</li>
                <li className="flex items-start gap-3 text-foreground font-medium"><span className="text-xl leading-none shrink-0 mt-0.5" role="img" aria-label="check">✅</span> Realiza <strong className="text-black dark:text-white">Follow-up ativo</strong> para não perder vendas</li>
                <li className="flex items-start gap-3 text-foreground font-medium"><span className="text-xl leading-none shrink-0 mt-0.5" role="img" aria-label="check">✅</span> Foco 100% em conversão e agendamento pago</li>
              </ul>
            </div>
          </div>

          {/* SUPORTE HUMANIZADO */}
          <div className="flex flex-col lg:flex-row items-center gap-16 bg-zinc-950 text-white rounded-[3rem] p-10 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
            <Ripple mainCircleSize={150} mainCircleOpacity={0.08} numCircles={6} className="opacity-30" />

            <div className="flex-1 space-y-6 relative z-10">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full font-bold mb-4 text-sm tracking-wide uppercase">
                <span className="text-xl leading-none mr-2" role="img" aria-label="users">👥</span> Para o Médico e sua Equipe
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                Você nunca estará sozinho com a IA.
              </h2>
              <div className="text-xl text-zinc-400">
                Nossa parceria vai além do software. Nós fazemos acompanhamento ativo e
                estamos constantemente analisando as métricas e <WordRotate className="text-white bg-primary px-2 rounded-md font-bold" words={["Otimizando o Atendimento", "Sugerindo Melhorias", "Garantindo Conversão"]} /> para sua clínica.
              </div>

              <ul className="space-y-3 pt-4 border-t border-white/10">
                <li className="flex items-center gap-3 text-lg"><span className="text-xl leading-none" role="img" aria-label="check">✅</span> Grupo VIP de suporte no WhatsApp</li>
                <li className="flex items-center gap-3 text-lg"><span className="text-xl leading-none" role="img" aria-label="check">✅</span> Especialistas reais guiando sua equipe</li>
                <li className="flex items-center gap-3 text-lg"><span className="text-xl leading-none" role="img" aria-label="check">✅</span> Treinamento completo da recepção</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="depoimentos" className="py-24 relative overflow-hidden bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200/50 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center mb-16">
          <h2 className="font-display text-4xl font-bold tracking-tight mb-4">O que as clínicas dizem</h2>
          <p className="text-xl text-muted-foreground">Quem usa Zelus não volta a depender de triagem 100% manual.</p>
        </div>

        <div className="relative flex h-[300px] w-full flex-col items-center justify-center overflow-hidden rounded-lg">
          <Marquee pauseOnHover className="[--duration:40s]">
            {reviews.map((review, i) => (
              <ReviewCard key={i} {...review} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-zinc-50 dark:from-zinc-950"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-zinc-50 dark:from-zinc-950"></div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 px-6 lg:px-12 max-w-5xl mx-auto">
        <div className="bg-zinc-950 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <Ripple mainCircleSize={180} mainCircleOpacity={0.06} numCircles={5} className="opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5 pointer-events-none" />
          <div className="relative z-10 space-y-8 flex flex-col items-center">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
              Alavanque sua clínica de forma eficiente e automática.
            </h2>
            <p className="text-zinc-400 text-xl max-w-2xl text-balance">
              O nosso processo garante uma implementação rápida e extremamente simples em menos de 10 dias.
            </p>
            <ShimmerButton background="#008959" className="h-16 px-10 text-lg mt-4 font-semibold shadow-emerald-900/20">
              <span className="whitespace-pre-wrap text-center leading-none tracking-tight text-white flex items-center gap-3">
                Agendar uma demonstração
                <span className="text-xl leading-none" role="img" aria-label="arrow right">👉</span>
              </span>
            </ShimmerButton>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-200/50 dark:border-white/5 py-12 text-center text-sm text-muted-foreground bg-zinc-50 dark:bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Image src="/logo-zelus.png" alt="Zelus" width={110} height={32} className="h-7 w-auto" />
          </div>
          <p>Zelus App © 2026. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-primary transition-colors">Termos de Uso</a>
          </div>
        </div>
      </footer>

    </main>
  );
}
