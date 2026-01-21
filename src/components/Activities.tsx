'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// Activity cards
export function PracticalActivities() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const activities = [
    {
      id: 'B.1',
      title: 'Esplora i player',
      time: '20-30 min',
      difficulty: 'Base',
      desc: 'Visitate le pagine "About" di OpenAI, Anthropic, Google DeepMind, Meta AI. Annotate mission e modello di business.',
      goal: 'Capire che dietro ogni chatbot c\'è un\'azienda con filosofia diversa.'
    },
    {
      id: 'B.2',
      title: 'Confronto architettura',
      time: '15-20 min',
      difficulty: 'Base',
      desc: 'Stesso prompt su ChatGPT e Microsoft Copilot. Entrambi usano GPT ma l\'esperienza è diversa.',
      goal: 'Capire che lo stesso "motore" dà esperienze diverse in base a orchestrazione e interfaccia.'
    },
    {
      id: 'B.3',
      title: 'Analisi critica news',
      time: '15-20 min',
      difficulty: 'Intermedio',
      desc: 'Trovate una news AI degli ultimi 7 giorni. Applicate le 5 domande. Verdetto: hype o sostanza?',
      goal: 'Sviluppare l\'abitudine di valutare criticamente gli annunci.'
    },
  ];

  return (
    <div ref={ref} className="grid md:grid-cols-3 gap-4">
      {activities.map((act, index) => (
        <motion.div
          key={act.id}
          className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: index * 0.1 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-1 rounded text-xs font-bold bg-[var(--accent-primary)] text-white">
              {act.id}
            </span>
            <span className="text-xs text-[var(--text-muted)]">{act.time}</span>
            <span className={`text-xs px-2 py-0.5 rounded ${
              act.difficulty === 'Base' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
            }`}>
              {act.difficulty}
            </span>
          </div>
          <h4 className="font-semibold text-[var(--text-primary)] mb-2">{act.title}</h4>
          <p className="text-sm text-[var(--text-secondary)] mb-3">{act.desc}</p>
          <p className="text-xs text-[var(--text-muted)] italic border-t border-[var(--border-subtle)] pt-2">
            → {act.goal}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

// Key Takeaways
export function KeyTakeaways() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const takeaways = [
    { num: '1', text: 'Modello ≠ Prodotto', sub: 'GPT è il motore, ChatGPT è l\'auto' },
    { num: '2', text: 'L\'orchestrazione fa la differenza', sub: 'Memoria, tool, connettori → spesso è quello che pagate' },
    { num: '3', text: 'Cloud vs locale = scelta di privacy', sub: 'Cloud più potente, locale più privato' },
    { num: '4', text: 'I Big 4 hanno punti di forza diversi', sub: 'OpenAI: volume · Google: integrazione · Anthropic: coding · Meta: open' },
    { num: '5', text: 'I benchmark orientano, non decidono', sub: 'L\'unico test che conta è sul vostro caso d\'uso' },
    { num: '6', text: 'La storia corre veloce', sub: 'Non memorizzate interfacce, capite le logiche' },
    { num: '7', text: 'Scetticismo sano sull\'hype', sub: 'Se non è disponibile oggi, aspettate' },
    { num: '8', text: 'Non rincorrete ogni novità', sub: 'Se funziona, non cambiatelo' },
    { num: '9', text: 'Generalista prima, specialista se serve', sub: 'Un chatbot copre l\'80% dei bisogni' },
    { num: '10', text: 'Il modello spesso conta meno del prompt', sub: 'Per task semplici, la differenza è minima' },
  ];

  return (
    <div ref={ref} className="grid md:grid-cols-2 gap-3">
      {takeaways.map((t, index) => (
        <motion.div
          key={t.num}
          className="flex gap-3 p-3 rounded-lg bg-[var(--bg-elevated)]"
          initial={{ opacity: 0, x: -10 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: index * 0.03 }}
        >
          <span className="w-7 h-7 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center text-xs font-bold flex-shrink-0">
            {t.num}
          </span>
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">{t.text}</p>
            <p className="text-xs text-[var(--text-muted)]">{t.sub}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Resources for further learning
export function FurtherResources() {
  const resources = [
    { name: 'LMSys Chatbot Arena', url: 'lmarena.ai', desc: 'Voti ciechi utenti reali' },
    { name: 'Artificial Analysis', url: 'artificialanalysis.ai', desc: 'Confronto prezzi e velocità' },
    { name: 'HuggingChat', url: 'huggingface.co/chat', desc: 'Prova modelli open source gratis' },
  ];

  return (
    <div className="glass-card p-5">
      <h5 className="font-semibold text-[var(--text-primary)] mb-3">Per approfondire</h5>
      <div className="grid md:grid-cols-3 gap-3">
        {resources.map(r => (
          <div key={r.name} className="p-3 rounded-lg bg-[var(--bg-elevated)]">
            <p className="text-sm font-medium text-[var(--text-primary)]">{r.name}</p>
            <p className="text-xs text-[var(--accent-primary)]">{r.url}</p>
            <p className="text-xs text-[var(--text-muted)]">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Module end CTA
export function ModuleEnd() {
  return (
    <div className="text-center py-16">
      <p className="text-lg text-[var(--text-secondary)] mb-4">
        Fine Modulo B
      </p>
      <p className="text-sm text-[var(--text-muted)]">
        Prossimo: Modulo C — I prodotti che userai
      </p>
    </div>
  );
}
