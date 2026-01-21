'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

// Interactive timeline - interactivity useful here for exploring history
export function AITimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [activeYear, setActiveYear] = useState('2022');

  const timeline = {
    '2022': {
      title: 'Il Big Bang',
      events: [
        { month: 'Nov', event: 'ChatGPT lanciato', impact: '100M utenti in 2 mesi, crescita più veloce della storia' }
      ],
      color: '#f97316'
    },
    '2023': {
      title: 'La corsa esplode',
      events: [
        { month: 'Mar', event: 'GPT-4 rilasciato', impact: 'Primo modello multimodale di OpenAI' },
        { month: 'Mar', event: 'Claude lanciato', impact: 'Anthropic entra nel mercato consumer' },
        { month: 'Lug', event: 'Llama 2 open source', impact: 'Meta democratizza i modelli' },
        { month: 'Dic', event: 'Gemini annunciato', impact: 'Google risponde con modello nativo multimodale' },
      ],
      color: '#22c55e'
    },
    '2024': {
      title: 'Multimodalità e reasoning',
      events: [
        { month: 'Mag', event: 'GPT-4o', impact: 'Audio/video in tempo reale' },
        { month: 'Set', event: 'o1 (reasoning)', impact: 'Modelli che "pensano" prima di rispondere' },
        { month: 'Dic', event: 'Gemini 2.0', impact: 'Google raggiunge la parità' },
      ],
      color: '#3b82f6'
    },
    '2025': {
      title: 'Shock e consolidamento',
      events: [
        { month: 'Gen', event: 'DeepSeek shock', impact: 'Prestazioni GPT-4 a $6M vs $100M+. Nvidia -18%' },
        { month: 'Apr', event: 'Llama 4', impact: '10M context, modelli aperti competitivi' },
        { month: 'Mag', event: 'GPT-5', impact: 'OpenAI mantiene la leadership' },
        { month: 'Giu', event: 'Claude Opus 4.5', impact: 'Record SWE-bench 80.9%' },
      ],
      color: '#a855f7'
    },
    '2026': {
      title: 'Oggi',
      events: [
        { month: 'Gen', event: 'ChatGPT Go ($8)', impact: '900M+ utenti settimanali' },
        { month: '', event: 'Gemini 3 Pro', impact: 'Record LMArena, 1M+ context' },
      ],
      color: '#ec4899'
    },
  };

  const years = Object.keys(timeline);

  return (
    <div ref={ref}>
      {/* Year selector */}
      <div className="flex justify-center gap-2 mb-6 flex-wrap">
        {years.map((year, index) => (
          <motion.button
            key={year}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeYear === year
                ? 'text-white'
                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
            }`}
            style={{
              backgroundColor: activeYear === year ? timeline[year as keyof typeof timeline].color : undefined
            }}
            onClick={() => setActiveYear(year)}
            initial={{ opacity: 0, y: -10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.05 }}
          >
            {year}
          </motion.button>
        ))}
      </div>

      {/* Events for selected year */}
      <motion.div
        key={activeYear}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card p-6"
        style={{ borderLeft: `4px solid ${timeline[activeYear as keyof typeof timeline].color}` }}
      >
        <h4 className="font-semibold text-lg text-[var(--text-primary)] mb-4">
          {activeYear}: {timeline[activeYear as keyof typeof timeline].title}
        </h4>
        <div className="space-y-4">
          {timeline[activeYear as keyof typeof timeline].events.map((event, index) => (
            <div key={index} className="flex gap-4">
              {event.month && (
                <span className="text-xs font-medium text-[var(--text-muted)] w-10 flex-shrink-0">
                  {event.month}
                </span>
              )}
              <div className={event.month ? '' : 'ml-10'}>
                <p className="text-sm font-medium text-[var(--text-primary)]">{event.event}</p>
                <p className="text-xs text-[var(--text-secondary)]">{event.impact}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// Pre-2022 context box
export function PrehistoryBox() {
  return (
    <div className="glass-card p-5 bg-[var(--bg-elevated)]">
      <h5 className="font-semibold text-[var(--text-primary)] mb-2">Prima del 2022: la preistoria</h5>
      <p className="text-sm text-[var(--text-secondary)]">
        GPT-1 (2018), GPT-2 (2019), GPT-3 (2020) esistevano, ma erano strumenti per sviluppatori.
        Il grande pubblico non ne sapeva nulla. <strong>ChatGPT</strong> fu il primo accessibile a tutti
        via chat gratuita.
      </p>
    </div>
  );
}

// Key message about history
export function HistoryInsight() {
  return (
    <div className="glass-card p-5 border-l-4 border-[var(--accent-primary)]">
      <h5 className="font-semibold text-[var(--text-primary)] mb-2">Il messaggio chiave</h5>
      <p className="text-sm text-[var(--text-secondary)]">
        L&apos;AI generativa è esplosa nel 2022. Da allora evolve ogni <strong>6-12 mesi</strong> con modelli
        significativamente migliori. Non ha senso memorizzare interfacce: <strong>capite le logiche</strong>,
        perché i dettagli cambieranno.
      </p>
    </div>
  );
}
