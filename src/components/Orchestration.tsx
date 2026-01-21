'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';

// Memory types visualization
export function MemoryTypes() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const memoryTypes = [
    {
      icon: '💬',
      title: 'Nella conversazione',
      description: 'Tutto quello che scrivete viene incluso nel "context". Quando chiudete la chat, svanisce.',
      persistence: 'Temporanea',
      color: '#fb923c'
    },
    {
      icon: '🧠',
      title: 'Tra conversazioni',
      description: '"Ricorda che lavoro nel marketing" → salvato e reinserito automaticamente nelle chat future.',
      persistence: 'Persistente',
      color: '#f97316'
    },
    {
      icon: '⚙️',
      title: 'Custom Instructions',
      description: 'Istruzioni permanenti che influenzano tutte le risposte. Una "personalità" che date all\'AI.',
      persistence: 'Permanente',
      color: '#ea580c'
    },
  ];

  return (
    <div ref={ref} className="space-y-4">
      {memoryTypes.map((mem, index) => (
        <motion.div
          key={mem.title}
          className="glass-card p-5 flex items-start gap-4"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: index * 0.1 }}
        >
          <span className="text-2xl">{mem.icon}</span>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-[var(--text-primary)]">{mem.title}</h4>
              <span
                className="px-2 py-0.5 rounded text-xs font-medium"
                style={{ backgroundColor: `${mem.color}20`, color: mem.color }}
              >
                {mem.persistence}
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">{mem.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Tools orbit visualization
export function ToolsOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const tools = [
    { id: 'web', icon: '🌐', name: 'Navigazione Web', desc: 'Cerca informazioni aggiornate su internet' },
    { id: 'code', icon: '💻', name: 'Code Interpreter', desc: 'Esegue codice Python, fa calcoli, genera grafici' },
    { id: 'image', icon: '🎨', name: 'Generazione Immagini', desc: 'GPT scrive prompt → DALL-E genera l\'immagine' },
    { id: 'pdf', icon: '📄', name: 'Lettura Documenti', desc: 'Analizza PDF, Word, Excel' },
    { id: 'drive', icon: '📁', name: 'Connettori', desc: 'Google Drive, Gmail, Calendar' },
    { id: 'agent', icon: '🤖', name: 'Agent Mode', desc: 'Esegue azioni su siti web' },
  ];

  return (
    <div ref={ref}>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {tools.map((tool, index) => (
          <motion.div
            key={tool.id}
            className={`glass-card p-4 cursor-pointer transition-all ${
              activeTool === tool.id ? 'ring-2 ring-[var(--accent-primary)]' : ''
            }`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.03 }}
            onClick={() => setActiveTool(activeTool === tool.id ? null : tool.id)}
          >
            <span className="text-2xl">{tool.icon}</span>
            <p className="text-sm font-medium text-[var(--text-primary)] mt-2">{tool.name}</p>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeTool && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 glass-card p-4 border-l-4 border-[var(--accent-primary)]"
          >
            <p className="text-sm text-[var(--text-secondary)]">
              {tools.find(t => t.id === activeTool)?.desc}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// RAG Pipeline visualization
export function RAGPipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { icon: '📤', title: 'Upload', desc: 'Caricate PDF, Word, testo' },
    { icon: '✂️', title: 'Chunk', desc: 'Documenti "spezzati" in pezzi' },
    { icon: '🔍', title: 'Index', desc: 'Pezzi indicizzati per ricerca' },
    { icon: '🎯', title: 'Search', desc: 'Trova i pezzi più rilevanti' },
    { icon: '✨', title: 'Generate', desc: 'Modello risponde usando quei pezzi' },
  ];

  return (
    <div ref={ref}>
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.1 }}
          >
            <motion.button
              className={`flex flex-col items-center p-3 rounded-xl transition-all min-w-[80px] ${
                activeStep === index
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
              }`}
              onClick={() => setActiveStep(index)}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-xl">{step.icon}</span>
              <span className="text-xs font-medium mt-1">{step.title}</span>
            </motion.button>

            {index < steps.length - 1 && (
              <span className="absolute top-1/2 -right-2 text-[var(--text-muted)] hidden md:block">→</span>
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        key={activeStep}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card p-4 text-center"
      >
        <span className="text-3xl">{steps[activeStep].icon}</span>
        <h4 className="font-semibold text-[var(--text-primary)] mt-2">{steps[activeStep].title}</h4>
        <p className="text-sm text-[var(--text-secondary)] mt-1">{steps[activeStep].desc}</p>
      </motion.div>

      <p className="text-xs text-[var(--text-muted)] text-center mt-4 italic">
        È come dare all&apos;AI un libro di riferimento da consultare, senza che lo &quot;impari&quot; permanentemente.
      </p>
    </div>
  );
}

// RAG examples
export function RAGExamples() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const examples = [
    { name: 'Analisi documenti', product: 'ChatGPT/Claude' },
    { name: 'Projects con file', product: 'Claude' },
    { name: 'Custom GPT + Knowledge', product: 'ChatGPT' },
    { name: 'NotebookLM', product: 'Google' },
  ];

  return (
    <div ref={ref} className="flex flex-wrap gap-2 justify-center">
      {examples.map((ex, i) => (
        <motion.div
          key={ex.name}
          className="px-3 py-2 rounded-lg bg-[var(--bg-elevated)] text-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: i * 0.05 }}
        >
          <span className="text-[var(--text-primary)]">{ex.name}</span>
          <span className="text-[var(--text-muted)]"> · {ex.product}</span>
        </motion.div>
      ))}
    </div>
  );
}

// ChatGPT Anatomy table
export function ChatGPTAnatomy() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const features = [
    { feature: 'Generare testo', provider: 'GPT-5.2 (modello)', icon: '✍️' },
    { feature: 'Ricordare preferenze', provider: 'Orchestrazione (Memory)', icon: '🧠' },
    { feature: 'Cercare sul web', provider: 'Orchestrazione (Bing)', icon: '🌐' },
    { feature: 'Generare immagini', provider: 'DALL-E (via orchestrazione)', icon: '🎨' },
    { feature: 'Eseguire codice', provider: 'Code Interpreter (orchestrazione)', icon: '💻' },
    { feature: 'Leggere PDF', provider: 'Orchestrazione (parser + RAG)', icon: '📄' },
    { feature: 'Mostrare la chat', provider: 'Interfaccia web/app', icon: '🖥️' },
  ];

  return (
    <div ref={ref} className="glass-card overflow-hidden">
      <div className="p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
        <h4 className="font-semibold text-[var(--text-primary)]">ChatGPT non è solo GPT</h4>
        <p className="text-xs text-[var(--text-muted)]">Chi fornisce cosa nel prodotto</p>
      </div>
      <div className="divide-y divide-[var(--border-subtle)]">
        {features.map((item, index) => (
          <motion.div
            key={item.feature}
            className="flex items-center gap-3 p-3 hover:bg-[var(--bg-hover)] transition-colors"
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.05 }}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="flex-1 text-sm text-[var(--text-primary)]">{item.feature}</span>
            <span className="text-xs text-[var(--text-muted)] text-right">{item.provider}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Key insight box
export function OrchestrationInsight() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="glass-card p-6 border-l-4 border-[var(--accent-primary)]"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
    >
      <h4 className="font-semibold text-[var(--text-primary)] mb-3">Il punto chiave</h4>
      <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
        <li className="flex gap-2">
          <span className="text-[var(--accent-primary)]">→</span>
          ChatGPT può fare cose che &quot;GPT puro&quot; non può fare
        </li>
        <li className="flex gap-2">
          <span className="text-[var(--accent-primary)]">→</span>
          Lo stesso GPT in un altro prodotto si comporta diversamente
        </li>
        <li className="flex gap-2">
          <span className="text-[var(--accent-primary)]">→</span>
          Le funzionalità che apprezzate spesso non sono del modello
        </li>
      </ul>
    </motion.div>
  );
}

// Note about memory
export function MemoryNote() {
  return (
    <div className="glass-card p-4 bg-amber-50/50 border-l-4 border-amber-500">
      <p className="text-sm text-[var(--text-secondary)]">
        <span className="font-semibold text-amber-600">Nota:</span> La memoria tra conversazioni è gestita
        dall&apos;orchestrazione, non dal modello. Il modello riceve ogni volta le istruzioni salvate
        come se le leggesse per la prima volta.
      </p>
    </div>
  );
}
