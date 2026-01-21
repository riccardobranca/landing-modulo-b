'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import {
  AnimatedSection,
  Float,
} from '@/components/AnimatedSection';
import {
  LayerStack,
  CarEngineMetaphor,
  CloudVsDevice,
  WhyArchitectureMatters,
  ModelVsProduct,
} from '@/components/ArchitectureLayers';
import {
  MemoryTypes,
  MemoryNote,
  ToolsOrbit,
  RAGPipeline,
  RAGExamples,
  ChatGPTAnatomy,
  OrchestrationInsight,
} from '@/components/Orchestration';
import {
  PlayerCards,
  SecondaryPlayers,
  LocalModelsGuide,
  BenchmarksExplained,
  LocalVsCloudDecision,
} from '@/components/Players';
import {
  GeopoliticsRace,
  ChipRestrictions,
  ItalyImplications,
  GeopoliticsInsight,
} from '@/components/Geopolitics';
import {
  AITimeline,
  PrehistoryBox,
  HistoryInsight,
} from '@/components/History';
import {
  FiveQuestions,
  HypeVsReality,
  ReliableSources,
  WhenToChange,
  NavigationRule,
} from '@/components/Navigation';
import {
  TradeoffTriangle,
  GeneralistVsSpecialist,
  WhenModelMatters,
  DecisionGuide,
  StartingPoint,
} from '@/components/Choosing';
import {
  PracticalActivities,
  KeyTakeaways,
  FurtherResources,
  ModuleEnd,
} from '@/components/Activities';

export default function ModuloB() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <main className="gradient-mesh min-h-screen">
      {/* Progress bar */}
      <motion.div className="progress-bar" style={{ scaleX }} />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[var(--bg-surface)]/90 border-b border-[var(--border-subtle)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-base font-semibold text-[var(--accent-primary)]">MODULO B</span>
          <span className="text-base text-[var(--text-secondary)]">Dal Modello al Prodotto</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-5 py-2.5 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] text-sm font-medium mb-8 border border-[var(--accent-primary)]/20">
              Corso AI per Professionisti
            </span>
          </motion.div>

          <motion.h1
            className="heading-hero mb-8"
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Dal Modello al{' '}
            <span className="text-gradient">Prodotto</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl mx-auto mb-16 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            Come si passa da un modello AI &quot;grezzo&quot; ai prodotti che usate ogni giorno.
            Architettura, player, storia, e come orientarsi senza perdersi nell&apos;hype.
          </motion.p>

          {/* Quick Win Box */}
          <motion.div
            className="glass-card p-6 max-w-2xl mx-auto text-left mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] text-xs font-medium rounded">
                Quick Win — 3 minuti
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] mb-3">
              Fate lo stesso esperimento su due strumenti:
            </p>
            <ol className="text-sm text-[var(--text-secondary)] space-y-2 mb-3">
              <li className="flex gap-2">
                <span className="text-[var(--accent-primary)] font-medium">1.</span>
                Aprite <strong>ChatGPT</strong> e scrivete: &quot;Qual è la capitale della Francia e perché è importante?&quot;
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--accent-primary)] font-medium">2.</span>
                Aprite <strong>Claude</strong> e scrivete la stessa domanda
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--accent-primary)] font-medium">3.</span>
                Confrontate: sono identiche? Diverse? Perché?
              </li>
            </ol>
            <p className="text-xs text-[var(--text-muted)] italic">
              State vedendo due modelli diversi con due stili diversi. Ora capiamo cosa c&apos;è dietro.
            </p>
          </motion.div>

          {/* Scroll indicator */}
          <Float>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span className="text-[var(--text-muted)] text-sm tracking-wide">Scorri per continuare</span>
              <div className="mt-3 text-2xl text-[var(--accent-primary)]">↓</div>
            </motion.div>
          </Float>
        </div>
      </section>

      {/* ===== SECTION B.1 - L'architettura a tre strati ===== */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <span className="text-sm text-[var(--accent-primary)] font-medium">B.1</span>
            <h2 className="heading-section mt-2 mb-4">L&apos;architettura a tre strati</h2>
            <p className="text-lg text-[var(--text-secondary)] mb-12">
              Ogni prodotto AI è fatto di tre livelli. Capirlo vi aiuta a usarli meglio.
            </p>
          </AnimatedSection>

          {/* B.1.1 - Modello vs Interfaccia */}
          <AnimatedSection delay={0.1} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Modello vs Interfaccia: il concetto chiave
            </h3>
            <ModelVsProduct />
          </AnimatedSection>

          {/* Car/Engine Metaphor */}
          <AnimatedSection delay={0.2} className="mb-16">
            <CarEngineMetaphor />
          </AnimatedSection>

          {/* B.1.2-4 - I tre strati */}
          <AnimatedSection delay={0.3} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              I tre strati di ogni prodotto AI
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Interfaccia, orchestrazione, modello. Tre livelli sovrapposti che lavorano insieme.
            </p>
            <LayerStack />
          </AnimatedSection>

          {/* ASCII Diagram for clarity */}
          <AnimatedSection delay={0.35} className="mb-16">
            <div className="code-block font-mono text-sm">
              <pre className="text-[var(--text-secondary)]">
{`┌─────────────────────────────────────────────┐
│           INTERFACCIA (UI/App)              │  ← Quello che vedete
├─────────────────────────────────────────────┤
│         STRATO DI ORCHESTRAZIONE            │  ← Routing, memoria, tool
├─────────────────────────────────────────────┤
│              MODELLO (LLM)                  │  ← Il "cervello"
└─────────────────────────────────────────────┘`}
              </pre>
            </div>
          </AnimatedSection>

          {/* B.1.5 - On-device vs Cloud */}
          <AnimatedSection delay={0.4} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Cloud vs On-device: dove gira l&apos;AI
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Un&apos;altra distinzione importante: dove viene eseguito il modello.
            </p>
            <CloudVsDevice />
          </AnimatedSection>

          {/* Note box */}
          <AnimatedSection delay={0.45} className="mb-16">
            <div className="glass-card p-5 border-l-4 border-amber-500 bg-amber-50/50">
              <p className="text-sm text-[var(--text-secondary)]">
                <span className="font-semibold text-amber-600">Tendenza:</span> I modelli on-device migliorano rapidamente,
                ma per ora i più potenti (GPT-5.2, Claude Opus 4.5, Gemini 3 Pro) girano solo in cloud.
              </p>
            </div>
          </AnimatedSection>

          {/* B.1.6 - Why it matters */}
          <AnimatedSection delay={0.5}>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Perché questa distinzione conta
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Capire l&apos;architettura vi aiuta in situazioni pratiche quotidiane.
            </p>
            <WhyArchitectureMatters />
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== SECTION B.2 - Cosa aggiunge l'orchestrazione ===== */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <span className="text-sm text-[var(--accent-primary)] font-medium">B.2</span>
            <h2 className="heading-section mt-2 mb-4">Cosa aggiunge l&apos;orchestrazione</h2>
            <p className="text-lg text-[var(--text-secondary)] mb-12">
              Il modello da solo non basta. È lo strato di orchestrazione che lo rende un prodotto completo.
            </p>
          </AnimatedSection>

          {/* B.2.1 - Memory */}
          <AnimatedSection delay={0.1} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Memoria: tre livelli diversi
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Come fa ChatGPT a &quot;ricordarsi&quot; di voi? Non è magia del modello.
            </p>
            <MemoryTypes />
            <div className="mt-4">
              <MemoryNote />
            </div>
          </AnimatedSection>

          {/* B.2.2 - Tools */}
          <AnimatedSection delay={0.2} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Tool: estendere le capacità
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Il modello può &quot;chiamare&quot; strumenti esterni. Clicca per vedere cosa fa ciascuno.
            </p>
            <ToolsOrbit />
          </AnimatedSection>

          {/* B.2.3 - RAG */}
          <AnimatedSection delay={0.3} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              RAG: dare documenti all&apos;AI
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Retrieval-Augmented Generation: come l&apos;AI può &quot;leggere&quot; i vostri file.
            </p>
            <RAGPipeline />
            <div className="mt-6">
              <p className="text-sm text-[var(--text-muted)] mb-3 text-center">Dove lo trovate già pronto:</p>
              <RAGExamples />
            </div>
          </AnimatedSection>

          {/* B.2.4 - ChatGPT Anatomy */}
          <AnimatedSection delay={0.4} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Anatomia di ChatGPT
            </h3>
            <ChatGPTAnatomy />
          </AnimatedSection>

          {/* Key insight */}
          <AnimatedSection delay={0.5}>
            <OrchestrationInsight />
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== SECTION B.3 - I player e i loro modelli ===== */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <span className="text-sm text-[var(--accent-primary)] font-medium">B.3</span>
            <h2 className="heading-section mt-2 mb-4">I player e i loro modelli</h2>
            <p className="text-lg text-[var(--text-secondary)] mb-12">
              Chi sono i protagonisti del mercato AI e quali strumenti offrono.
            </p>
          </AnimatedSection>

          {/* B.3.1 - Main Players */}
          <AnimatedSection delay={0.1} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              I quattro grandi
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              OpenAI, Anthropic, Google e Meta dominano il mercato. Ognuno con filosofia diversa.
            </p>
            <PlayerCards />
          </AnimatedSection>

          {/* B.3.2 - Secondary Players */}
          <AnimatedSection delay={0.2} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Altri player da conoscere
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Aziende più piccole ma con proposte interessanti.
            </p>
            <SecondaryPlayers />
          </AnimatedSection>

          {/* B.3.3 - Local Models */}
          <AnimatedSection delay={0.3} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Modelli locali: AI sul tuo computer
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Come far girare modelli open-source direttamente sul vostro Mac o PC.
            </p>
            <LocalModelsGuide />
          </AnimatedSection>

          {/* B.3.4 - Understanding Benchmarks */}
          <AnimatedSection delay={0.4} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Come leggere i benchmark
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Quando vedete &quot;GPT-5.2 batte Claude su MMLU&quot;, cosa significa davvero?
            </p>
            <BenchmarksExplained />
          </AnimatedSection>

          {/* B.3.5 - Decision Guide */}
          <AnimatedSection delay={0.5}>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Cloud o locale?
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Una guida pratica per scegliere.
            </p>
            <LocalVsCloudDecision />
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== SECTION B.4 - Geopolitica dell'AI ===== */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <span className="text-sm text-[var(--accent-primary)] font-medium">B.4</span>
            <h2 className="heading-section mt-2 mb-4">Geopolitica dell&apos;AI</h2>
            <p className="text-lg text-[var(--text-secondary)] mb-12">
              L&apos;AI è diventata un campo di competizione tra superpotenze. Chi controlla cosa?
            </p>
          </AnimatedSection>

          {/* B.4.1 - The race */}
          <AnimatedSection delay={0.1} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              La corsa USA-Cina-Europa
            </h3>
            <GeopoliticsRace />
          </AnimatedSection>

          {/* B.4.2 - Chip restrictions */}
          <AnimatedSection delay={0.2} className="mb-16">
            <ChipRestrictions />
          </AnimatedSection>

          {/* B.4.3 - Italy implications */}
          <AnimatedSection delay={0.3} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Cosa significa per voi in Italia
            </h3>
            <ItalyImplications />
          </AnimatedSection>

          {/* Key insight */}
          <AnimatedSection delay={0.4}>
            <GeopoliticsInsight />
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== SECTION B.5 - Storia essenziale ===== */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <span className="text-sm text-[var(--accent-primary)] font-medium">B.5</span>
            <h2 className="heading-section mt-2 mb-4">Come ci siamo arrivati</h2>
            <p className="text-lg text-[var(--text-secondary)] mb-12">
              Storia essenziale dell&apos;AI generativa. Da strumento per nerd a 900 milioni di utenti.
            </p>
          </AnimatedSection>

          {/* B.5.1 - Prehistory */}
          <AnimatedSection delay={0.1} className="mb-16">
            <PrehistoryBox />
          </AnimatedSection>

          {/* B.5.2-3 - Timeline */}
          <AnimatedSection delay={0.2} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Timeline: i momenti chiave
            </h3>
            <AITimeline />
          </AnimatedSection>

          {/* Key insight */}
          <AnimatedSection delay={0.3}>
            <HistoryInsight />
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== SECTION B.6 - Orientarsi nel flusso ===== */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <span className="text-sm text-[var(--accent-primary)] font-medium">B.6</span>
            <h2 className="heading-section mt-2 mb-4">Orientarsi nel flusso</h2>
            <p className="text-lg text-[var(--text-secondary)] mb-12">
              Ogni settimana qualcuno annuncia &quot;la rivoluzione&quot;. Come distinguere segnale e rumore?
            </p>
          </AnimatedSection>

          {/* B.6.1 - 5 questions */}
          <AnimatedSection delay={0.1} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Le 5 domande da farsi sempre
            </h3>
            <FiveQuestions />
          </AnimatedSection>

          {/* B.6.2 - Hype vs Reality */}
          <AnimatedSection delay={0.2} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Hype vs Realtà
            </h3>
            <HypeVsReality />
          </AnimatedSection>

          {/* B.6.3 - Sources */}
          <AnimatedSection delay={0.3} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Fonti affidabili
            </h3>
            <ReliableSources />
          </AnimatedSection>

          {/* B.6.4 - When to change */}
          <AnimatedSection delay={0.4} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Quando cambiare strumento
            </h3>
            <WhenToChange />
          </AnimatedSection>

          {/* Key rule */}
          <AnimatedSection delay={0.5}>
            <NavigationRule />
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== SECTION B.7 - Scegliere il modello giusto ===== */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <span className="text-sm text-[var(--accent-primary)] font-medium">B.7</span>
            <h2 className="heading-section mt-2 mb-4">Scegliere il modello giusto</h2>
            <p className="text-lg text-[var(--text-secondary)] mb-12">
              Guida pratica per orientarsi tra modelli, piani e trade-off.
            </p>
          </AnimatedSection>

          {/* B.7.1 - Tradeoff triangle */}
          <AnimatedSection delay={0.1} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Velocità vs Qualità vs Costo
            </h3>
            <TradeoffTriangle />
          </AnimatedSection>

          {/* B.7.2 - Generalist vs Specialist */}
          <AnimatedSection delay={0.2} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Generalista vs Specialista
            </h3>
            <GeneralistVsSpecialist />
          </AnimatedSection>

          {/* B.7.3 - When model matters */}
          <AnimatedSection delay={0.3} className="mb-16">
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
              Quando il modello conta (e quando no)
            </h3>
            <WhenModelMatters />
          </AnimatedSection>

          {/* B.7.4 - Decision guide */}
          <AnimatedSection delay={0.4} className="mb-16">
            <DecisionGuide />
          </AnimatedSection>

          {/* Starting point */}
          <AnimatedSection delay={0.5}>
            <StartingPoint />
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== SECTION B.8 - Attività pratiche ===== */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <span className="text-sm text-[var(--accent-primary)] font-medium">B.8</span>
            <h2 className="heading-section mt-2 mb-4">Attività pratiche</h2>
            <p className="text-lg text-[var(--text-secondary)] mb-12">
              Esercizi per consolidare la comprensione dell&apos;ecosistema AI.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <PracticalActivities />
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* ===== Key Takeaways ===== */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="heading-section mb-4">Key Takeaways</h2>
            <p className="text-lg text-[var(--text-secondary)] mb-12">
              I 10 punti chiave da ricordare.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="mb-12">
            <KeyTakeaways />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <FurtherResources />
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <ModuleEnd />
          </AnimatedSection>
        </div>
      </section>

    </main>
  );
}
