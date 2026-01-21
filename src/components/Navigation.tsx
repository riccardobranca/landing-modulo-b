'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// 5 questions to evaluate AI news
export function FiveQuestions() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const questions = [
    { num: '1', q: 'Chi l\'ha fatto?', tip: 'OpenAI/Google/Anthropic hanno peso diverso da startup sconosciute' },
    { num: '2', q: 'È disponibile o "coming soon"?', tip: '~50% degli annunci non si concretizza mai' },
    { num: '3', q: 'A che prezzo?', tip: 'Gratis oggi, quanto costerà quando dovrete pagare?' },
    { num: '4', q: 'Ci sono demo reali?', tip: 'Video di utilizzo > grafici benchmark' },
    { num: '5', q: 'Cosa dicono dopo una settimana?', tip: 'Aspettate le recensioni di chi lo usa davvero' },
  ];

  return (
    <div ref={ref} className="space-y-3">
      {questions.map((item, index) => (
        <motion.div
          key={item.num}
          className="glass-card p-4 flex gap-4"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: index * 0.05 }}
        >
          <span className="w-8 h-8 rounded-full bg-[var(--accent-primary)] text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
            {item.num}
          </span>
          <div>
            <p className="font-medium text-[var(--text-primary)]">{item.q}</p>
            <p className="text-sm text-[var(--text-muted)]">{item.tip}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Hype vs Reality signals
export function HypeVsReality() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="grid md:grid-cols-2 gap-4"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      {/* Hype signals */}
      <div className="glass-card p-5 border-t-3 border-red-500" style={{ borderTop: '3px solid #ef4444' }}>
        <h5 className="font-semibold text-red-600 mb-3">🚨 Segnali di hype</h5>
        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
          <li>• &quot;Rivoluzionerà tutto&quot; senza spiegare come</li>
          <li>• Solo benchmark, nessuna demo reale</li>
          <li>• &quot;Coming soon&quot; senza data precisa</li>
          <li>• Paragoni con l&apos;intelligenza umana</li>
          <li>• Promesse di sostituire interi settori</li>
        </ul>
      </div>

      {/* Reality signals */}
      <div className="glass-card p-5" style={{ borderTop: '3px solid #22c55e' }}>
        <h5 className="font-semibold text-green-600 mb-3">✓ Segnali di sostanza</h5>
        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
          <li>• Prodotto già disponibile e provabile</li>
          <li>• Utenti reali che lo usano da settimane</li>
          <li>• Casi d&apos;uso specifici e limitati ma funzionanti</li>
          <li>• Ammissione onesta dei limiti</li>
          <li>• Pricing chiaro</li>
        </ul>
      </div>
    </motion.div>
  );
}

// Sources for staying updated
export function ReliableSources() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const sources = {
    italiano: [
      { name: 'Guerre di Rete', author: 'Carola Frediani', type: 'Newsletter' },
      { name: 'Algorithm', author: 'Luca Martinelli', type: 'Newsletter' },
    ],
    inglese: [
      { name: 'The Batch', author: 'Andrew Ng', type: 'Newsletter' },
      { name: 'AI Breakfast', author: '', type: 'Newsletter quotidiana' },
      { name: 'TLDR AI', author: '', type: 'Riassunto giornaliero' },
    ],
    video: [
      { name: 'Two Minute Papers', author: '', type: 'Demo visuali' },
      { name: 'AI Explained', author: '', type: 'Spiegazioni tecniche' },
    ],
  };

  return (
    <motion.div
      ref={ref}
      className="grid md:grid-cols-3 gap-4"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <div className="glass-card p-4">
        <h5 className="font-semibold text-sm text-[var(--text-primary)] mb-3">🇮🇹 In italiano</h5>
        {sources.italiano.map(s => (
          <div key={s.name} className="mb-2">
            <p className="text-sm font-medium text-[var(--text-primary)]">{s.name}</p>
            <p className="text-xs text-[var(--text-muted)]">{s.author} · {s.type}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-4">
        <h5 className="font-semibold text-sm text-[var(--text-primary)] mb-3">🇬🇧 In inglese</h5>
        {sources.inglese.map(s => (
          <div key={s.name} className="mb-2">
            <p className="text-sm font-medium text-[var(--text-primary)]">{s.name}</p>
            <p className="text-xs text-[var(--text-muted)]">{s.author ? `${s.author} · ` : ''}{s.type}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-4">
        <h5 className="font-semibold text-sm text-[var(--text-primary)] mb-3">🎬 Video</h5>
        {sources.video.map(s => (
          <div key={s.name} className="mb-2">
            <p className="text-sm font-medium text-[var(--text-primary)]">{s.name}</p>
            <p className="text-xs text-[var(--text-muted)]">{s.type}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// When to change tools
export function WhenToChange() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="grid md:grid-cols-2 gap-4"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <div className="glass-card p-5" style={{ borderTop: '3px solid #22c55e' }}>
        <h5 className="font-semibold text-green-600 mb-3">✓ Vale la pena cambiare</h5>
        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
          <li>• Lo strumento attuale non risolve un problema specifico</li>
          <li>• Il nuovo è già disponibile e stabile</li>
          <li>• Il miglioramento è sostanziale per il vostro caso</li>
          <li>• Il costo di apprendimento è giustificato</li>
        </ul>
      </div>

      <div className="glass-card p-5" style={{ borderTop: '3px solid #ef4444' }}>
        <h5 className="font-semibold text-red-600 mb-3">✗ NON vale la pena</h5>
        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
          <li>• State già ottenendo buoni risultati</li>
          <li>• Il nuovo è &quot;marginalmente meglio&quot; nei benchmark</li>
          <li>• È appena uscito e non è testato</li>
          <li>• Dovreste reimparare tutto per beneficio minimo</li>
        </ul>
      </div>
    </motion.div>
  );
}

// Key rule for navigation
export function NavigationRule() {
  return (
    <div className="glass-card p-5 border-l-4 border-[var(--accent-primary)]">
      <h5 className="font-semibold text-[var(--text-primary)] mb-2">La regola pratica</h5>
      <p className="text-sm text-[var(--text-secondary)]">
        Se uno strumento funziona per quello che dovete fare, <strong>non cambiatelo</strong> solo perché
        &quot;c&apos;è qualcosa di nuovo&quot;. Il tempo speso a rincorrere l&apos;ultima novità è tempo sottratto al lavoro vero.
      </p>
    </div>
  );
}
