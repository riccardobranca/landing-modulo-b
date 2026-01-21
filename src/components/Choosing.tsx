'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// Quality/Speed/Cost triangle
export function TradeoffTriangle() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const corners = [
    { label: 'QUALITÀ', emoji: '🎯', models: 'GPT-5.2 Pro, Claude Opus, Gemini Ultra', example: 'Analisi legali, decisioni critiche' },
    { label: 'VELOCITÀ', emoji: '⚡', models: 'GPT-4o, Claude Haiku, Gemini Flash', example: 'Chat quotidiane, bozze rapide' },
    { label: 'COSTO', emoji: '💰', models: 'Free tiers, Llama 4 locale', example: 'Volume alto, task semplici' },
  ];

  return (
    <div ref={ref}>
      {/* Visual triangle hint */}
      <motion.div
        className="text-center mb-6"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        <p className="text-sm text-[var(--text-muted)] mb-2">Non potete avere tutto. Scegliete cosa conta di più:</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-4">
        {corners.map((corner, index) => (
          <motion.div
            key={corner.label}
            className="glass-card p-5 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.1 }}
          >
            <span className="text-3xl">{corner.emoji}</span>
            <h5 className="font-semibold text-[var(--text-primary)] mt-2">{corner.label}</h5>
            <p className="text-xs text-[var(--accent-primary)] mt-2">{corner.models}</p>
            <p className="text-xs text-[var(--text-muted)] mt-1 italic">{corner.example}</p>
          </motion.div>
        ))}
      </div>

      {/* Balanced option */}
      <motion.div
        className="mt-4 glass-card p-4 text-center bg-[var(--accent-primary)]/5"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3 }}
      >
        <p className="text-sm text-[var(--text-primary)]">
          <span className="font-semibold">Bilanciato:</span> Claude Sonnet, GPT-5.2 standard → la maggior parte degli usi
        </p>
      </motion.div>
    </div>
  );
}

// Generalist vs Specialist
export function GeneralistVsSpecialist() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const specialists = [
    { name: 'Perplexity', use: 'Ricerca con fonti', better: 'meglio di ChatGPT per fact-finding' },
    { name: 'GitHub Copilot', use: 'Coding in IDE', better: 'meglio per programmazione quotidiana' },
    { name: 'Midjourney', use: 'Immagini artistiche', better: 'meglio di DALL-E per certi stili' },
    { name: 'NotebookLM', use: 'Studio su documenti', better: 'meglio per apprendimento' },
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <div className="glass-card p-5 mb-4">
        <h5 className="font-semibold text-[var(--text-primary)] mb-2">🌐 Generalisti</h5>
        <p className="text-sm text-[var(--text-secondary)]">
          GPT-5.2, Claude Opus, Gemini 3 Pro fanno un po&apos; tutto discretamente bene.
          Per l&apos;80% dei bisogni bastano questi.
        </p>
      </div>

      <div className="glass-card p-5">
        <h5 className="font-semibold text-[var(--text-primary)] mb-3">🎯 Specialisti</h5>
        <div className="grid grid-cols-2 gap-3">
          {specialists.map(s => (
            <div key={s.name} className="p-3 rounded-lg bg-[var(--bg-elevated)]">
              <p className="text-sm font-medium text-[var(--text-primary)]">{s.name}</p>
              <p className="text-xs text-[var(--accent-primary)]">{s.use}</p>
              <p className="text-xs text-[var(--text-muted)]">{s.better}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-sm text-[var(--text-muted)] text-center mt-4 italic">
        Partite dal generalista, specializzatevi se serve.
      </p>
    </motion.div>
  );
}

// When model matters
export function WhenModelMatters() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="grid md:grid-cols-2 gap-4"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <div className="glass-card p-5" style={{ borderTop: '3px solid #f97316' }}>
        <h5 className="font-semibold text-[var(--accent-primary)] mb-3">Il modello conta quando:</h5>
        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
          <li>• Ragionamento complesso → reasoning models</li>
          <li>• Documenti molto lunghi → context window</li>
          <li>• Coding centrale → Claude Opus (record SWE-bench)</li>
          <li>• Funzionalità specifiche → connettori, Agent</li>
        </ul>
      </div>

      <div className="glass-card p-5" style={{ borderTop: '3px solid #6b7280' }}>
        <h5 className="font-semibold text-[var(--text-muted)] mb-3">Il modello NON conta quando:</h5>
        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
          <li>• Email e testi brevi</li>
          <li>• Brainstorming e idee</li>
          <li>• Riassunti documenti normali</li>
          <li>• Chat casuali</li>
        </ul>
        <p className="text-xs text-[var(--text-muted)] mt-3 italic">
          Per questi task, GPT-4o ≈ Claude Sonnet ≈ Gemini Flash
        </p>
      </div>
    </motion.div>
  );
}

// Practical decision guide
export function DecisionGuide() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const recommendations = [
    { need: 'GPT-4o senza limiti, budget minimo', rec: 'ChatGPT Go', price: '$8' },
    { need: 'Uso generale', rec: 'ChatGPT Plus o Claude Pro', price: '$20' },
    { need: 'Integrazione Google Workspace', rec: 'Google AI Pro', price: '$20' },
    { need: 'Coding intensivo', rec: 'Claude Pro', price: '$20' },
    { need: 'Ricerca con fonti', rec: 'Perplexity Pro', price: '$20' },
    { need: 'Volume altissimo', rec: 'Claude Max', price: '$100' },
    { need: 'Privacy totale', rec: 'Llama 4 locale', price: 'Gratis' },
  ];

  return (
    <motion.div
      ref={ref}
      className="glass-card overflow-hidden"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <div className="p-4 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
        <h5 className="font-semibold text-[var(--text-primary)]">Guida pratica per decidere</h5>
      </div>
      <div className="divide-y divide-[var(--border-subtle)]">
        {recommendations.map(r => (
          <div key={r.need} className="flex items-center justify-between p-3 hover:bg-[var(--bg-hover)] transition-colors">
            <span className="text-sm text-[var(--text-secondary)]">{r.need}</span>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-[var(--text-primary)]">{r.rec}</span>
              <span className="text-xs px-2 py-1 rounded bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                {r.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// Starting point advice
export function StartingPoint() {
  return (
    <div className="glass-card p-5 border-l-4 border-[var(--accent-primary)]">
      <h5 className="font-semibold text-[var(--text-primary)] mb-3">Se non sapete da dove partire:</h5>
      <ol className="space-y-2 text-sm text-[var(--text-secondary)]">
        <li><span className="font-medium text-[var(--accent-primary)]">1.</span> Iniziate con ChatGPT Free o Claude Free</li>
        <li><span className="font-medium text-[var(--accent-primary)]">2.</span> Usateli qualche settimana sui vostri task reali</li>
        <li><span className="font-medium text-[var(--accent-primary)]">3.</span> Notate dove vi sembrano limitati</li>
        <li><span className="font-medium text-[var(--accent-primary)]">4.</span> Decidete se i limiti giustificano un upgrade</li>
      </ol>
    </div>
  );
}
