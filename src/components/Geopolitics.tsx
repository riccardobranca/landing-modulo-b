'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// Main geopolitics race visualization - static cards
export function GeopoliticsRace() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const regions = [
    {
      flag: '🇺🇸',
      name: 'USA',
      share: '90%',
      players: 'OpenAI, Google, Anthropic, Meta',
      strategy: 'Dominanza tecnologica',
      color: '#3b82f6'
    },
    {
      flag: '🇨🇳',
      name: 'Cina',
      share: '~8%',
      players: 'DeepSeek, Alibaba, Baidu',
      strategy: 'Efficienza estrema, costi bassi',
      color: '#ef4444'
    },
    {
      flag: '🇪🇺',
      name: 'Europa',
      share: '~2%',
      players: 'Mistral (Francia)',
      strategy: 'Regolamentazione (AI Act)',
      color: '#eab308'
    },
  ];

  return (
    <div ref={ref} className="grid md:grid-cols-3 gap-4">
      {regions.map((region, index) => (
        <motion.div
          key={region.name}
          className="glass-card p-5 text-center"
          style={{ borderTop: `3px solid ${region.color}` }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: index * 0.1 }}
        >
          <span className="text-4xl">{region.flag}</span>
          <h4 className="font-semibold text-[var(--text-primary)] mt-2">{region.name}</h4>
          <p className="text-2xl font-bold mt-1" style={{ color: region.color }}>{region.share}</p>
          <p className="text-xs text-[var(--text-muted)]">dei modelli che usate</p>
          <div className="mt-3 pt-3 border-t border-[var(--border-subtle)]">
            <p className="text-xs text-[var(--text-secondary)]">{region.players}</p>
            <p className="text-xs text-[var(--text-muted)] mt-1 italic">{region.strategy}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Chip export restrictions - simple info box
export function ChipRestrictions() {
  return (
    <div className="glass-card p-5 border-l-4 border-red-500 bg-red-50/30">
      <h5 className="font-semibold text-[var(--text-primary)] mb-2">Export chip USA → Cina</h5>
      <p className="text-sm text-[var(--text-secondary)]">
        Gli USA hanno imposto restrizioni sull&apos;export di chip avanzati (Nvidia) verso la Cina.
        Se le tensioni aumentassero, l&apos;accesso a certi servizi potrebbe cambiare.
      </p>
      <p className="text-xs text-[var(--text-muted)] mt-2 italic">
        Non probabile nel breve termine, ma bene saperlo.
      </p>
    </div>
  );
}

// What it means for Italy
export function ItalyImplications() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const points = [
    {
      icon: '🏛️',
      title: 'Dipendenza USA',
      desc: 'ChatGPT, Claude, Gemini transitano su server americani (CLOUD Act). Per dati sensibili potrebbe essere un problema.'
    },
    {
      icon: '📜',
      title: 'AI Act europeo',
      desc: 'Da febbraio 2025 regole specifiche. L\'Europa compete sulle regole, non sui modelli.'
    },
    {
      icon: '🛡️',
      title: 'Alternative',
      desc: 'Mistral = GDPR nativo. Modelli locali = zero dipendenza da provider esterni.'
    },
  ];

  return (
    <div ref={ref} className="space-y-3">
      {points.map((point, index) => (
        <motion.div
          key={point.title}
          className="glass-card p-4 flex gap-4"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: index * 0.1 }}
        >
          <span className="text-2xl">{point.icon}</span>
          <div>
            <h5 className="font-semibold text-sm text-[var(--text-primary)]">{point.title}</h5>
            <p className="text-sm text-[var(--text-secondary)]">{point.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Key insight for geopolitics
export function GeopoliticsInsight() {
  return (
    <div className="glass-card p-5 border-l-4 border-[var(--accent-primary)]">
      <h5 className="font-semibold text-[var(--text-primary)] mb-2">Il punto chiave</h5>
      <p className="text-sm text-[var(--text-secondary)]">
        Non dovete diventare esperti di geopolitica. Ma essere <strong>power user consapevoli</strong>:
        sapere chi controlla la tecnologia che usate vi permette di fare scelte informate.
      </p>
    </div>
  );
}
