'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';

// Interactive 3-layer stack visualization
export function LayerStack() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  const layers = [
    {
      id: 0,
      name: 'Interfaccia',
      subtitle: 'Quello che vedete',
      icon: '🖥️',
      color: '#f97316',
      examples: ['Sito web', 'App mobile', 'Sidebar browser', 'API'],
      description: 'La "carrozzeria" del prodotto: chat, pulsanti, menu.'
    },
    {
      id: 1,
      name: 'Orchestrazione',
      subtitle: 'Routing, memoria, tool',
      icon: '⚙️',
      color: '#ea580c',
      examples: ['Memoria conversazioni', 'Navigazione web', 'Code interpreter', 'Connettori'],
      description: 'Il cruscotto che coordina tutto e aggiunge funzionalità.'
    },
    {
      id: 2,
      name: 'Modello (LLM)',
      subtitle: 'Il "cervello"',
      icon: '🧠',
      color: '#c2410c',
      examples: ['GPT-5.2', 'Claude Opus', 'Gemini 3', 'Llama 4'],
      description: 'Il motore che genera le risposte. Sa solo predire testo.'
    },
  ];

  return (
    <div ref={ref} className="relative">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Stack visualization */}
        <div className="flex-1 flex flex-col gap-2 w-full max-w-md">
          {layers.map((layer, index) => (
            <motion.div
              key={layer.id}
              className="relative cursor-pointer"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              onMouseEnter={() => setActiveLayer(layer.id)}
              onMouseLeave={() => setActiveLayer(null)}
            >
              <motion.div
                className="glass-card p-5 border-l-4 transition-all"
                style={{ borderLeftColor: layer.color }}
                animate={{
                  scale: activeLayer === layer.id ? 1.02 : 1,
                  boxShadow: activeLayer === layer.id
                    ? `0 8px 30px ${layer.color}20`
                    : '0 1px 2px rgba(0,0,0,0.03)'
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{layer.icon}</span>
                  <div>
                    <h4 className="font-semibold text-[var(--text-primary)]">{layer.name}</h4>
                    <p className="text-xs text-[var(--text-muted)]">{layer.subtitle}</p>
                  </div>
                </div>
              </motion.div>

              {/* Connector line */}
              {index < layers.length - 1 && (
                <div className="absolute left-8 -bottom-2 w-0.5 h-4 bg-[var(--border-default)]" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Detail panel */}
        <div className="flex-1 w-full">
          <AnimatePresence mode="wait">
            {activeLayer !== null ? (
              <motion.div
                key={activeLayer}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-card p-6"
                style={{ borderTop: `3px solid ${layers[activeLayer].color}` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{layers[activeLayer].icon}</span>
                  <div>
                    <h4 className="text-lg font-semibold" style={{ color: layers[activeLayer].color }}>
                      {layers[activeLayer].name}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {layers[activeLayer].description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {layers[activeLayer].examples.map((ex) => (
                    <span
                      key={ex}
                      className="px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${layers[activeLayer].color}15`,
                        color: layers[activeLayer].color
                      }}
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card p-6 text-center"
              >
                <p className="text-[var(--text-muted)]">
                  👆 Passa il mouse su uno strato per i dettagli
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// Car/Engine metaphor animation
export function CarEngineMetaphor() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isOpen, setIsOpen] = useState(false);

  const products = [
    { name: 'ChatGPT', engine: 'GPT-5.2', company: 'OpenAI' },
    { name: 'Copilot', engine: 'GPT-5.2', company: 'Microsoft' },
    { name: 'Claude', engine: 'Claude Opus', company: 'Anthropic' },
    { name: 'Gemini', engine: 'Gemini 3', company: 'Google' },
  ];

  return (
    <div ref={ref} className="glass-card p-6 overflow-hidden">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Car visualization */}
        <motion.div
          className="relative w-64 h-40 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
        >
          {/* Car body */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl border-2 border-orange-200 flex items-center justify-center"
            animate={{
              y: isOpen ? -20 : 0,
              rotateX: isOpen ? 10 : 0
            }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <div className="text-center">
              <span className="text-4xl">🚗</span>
              <p className="text-sm font-medium text-orange-600 mt-1">ChatGPT</p>
              <p className="text-xs text-orange-400">Il prodotto</p>
            </div>
          </motion.div>

          {/* Engine (revealed on click) */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="absolute inset-x-4 bottom-2 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
              >
                <div className="text-center text-white">
                  <span className="text-2xl">⚡</span>
                  <p className="text-sm font-bold">GPT-5.2</p>
                  <p className="text-xs opacity-80">Il motore</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="absolute -bottom-6 left-0 right-0 text-center text-xs text-[var(--text-muted)]">
            {isOpen ? 'Clicca per chiudere' : 'Clicca per aprire il cofano'}
          </p>
        </motion.div>

        {/* Explanation */}
        <div className="flex-1">
          <h4 className="font-semibold text-[var(--text-primary)] mb-3">
            Stesso motore, auto diverse
          </h4>
          <p className="text-sm text-[var(--text-secondary)] mb-4">
            Lo stesso modello può alimentare prodotti diversi con esperienze diverse.
          </p>

          <div className="grid grid-cols-2 gap-2">
            {products.map((p, i) => (
              <motion.div
                key={p.name}
                className="flex items-center gap-2 p-2 rounded-lg bg-[var(--bg-elevated)]"
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="w-2 h-2 rounded-full bg-[var(--accent-primary)]" />
                <div>
                  <p className="text-xs font-medium text-[var(--text-primary)]">{p.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{p.engine}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Cloud vs On-device comparison
export function CloudVsDevice() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [activeTab, setActiveTab] = useState<'cloud' | 'device'>('cloud');

  const data = {
    cloud: {
      icon: '☁️',
      title: 'Cloud',
      subtitle: 'La maggior parte dei casi',
      pros: ['Modelli potentissimi', 'Nessun requisito hardware', 'Sempre aggiornato'],
      cons: ['Richiede connessione', 'Dati viaggiano su internet', 'Dipendenza dal provider'],
      examples: ['ChatGPT', 'Claude', 'Gemini', 'Perplexity']
    },
    device: {
      icon: '💻',
      title: 'On-device',
      subtitle: 'Privacy totale',
      pros: ['Privacy assoluta', 'Funziona offline', 'Nessuna dipendenza'],
      cons: ['Modelli più piccoli', 'Richiede hardware potente', 'Setup manuale'],
      examples: ['Apple Intelligence', 'Ollama', 'LM Studio', 'Gemini Nano']
    }
  };

  const active = data[activeTab];

  return (
    <div ref={ref}>
      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(['cloud', 'device'] as const).map((tab) => (
          <motion.button
            key={tab}
            className={`flex-1 py-3 px-4 rounded-xl font-medium text-sm transition-all ${
              activeTab === tab
                ? 'bg-[var(--accent-primary)] text-white'
                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
            }`}
            onClick={() => setActiveTab(tab)}
            whileTap={{ scale: 0.98 }}
          >
            <span className="mr-2">{data[tab].icon}</span>
            {data[tab].title}
          </motion.button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">{active.icon}</span>
            <div>
              <h4 className="font-semibold text-[var(--text-primary)]">{active.title}</h4>
              <p className="text-sm text-[var(--text-muted)]">{active.subtitle}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            {/* Pros */}
            <div>
              <p className="text-xs font-medium text-green-600 mb-2">✓ Vantaggi</p>
              <ul className="space-y-1">
                {active.pros.map((pro) => (
                  <li key={pro} className="text-sm text-[var(--text-secondary)] flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-green-500" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            {/* Cons */}
            <div>
              <p className="text-xs font-medium text-red-500 mb-2">✗ Svantaggi</p>
              <ul className="space-y-1">
                {active.cons.map((con) => (
                  <li key={con} className="text-sm text-[var(--text-secondary)] flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-red-400" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Examples */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-subtle)]">
            {active.examples.map((ex) => (
              <span
                key={ex}
                className="px-3 py-1 rounded-full text-xs bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              >
                {ex}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Why architecture matters - practical implications
export function WhyArchitectureMatters() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const implications = [
    {
      icon: '🔧',
      title: 'Quando non funziona',
      description: 'Il problema può essere nel modello, nell\'orchestrazione, o nell\'interfaccia.'
    },
    {
      icon: '⚖️',
      title: 'Quando confronti',
      description: 'Stesso modello in prodotti diversi = esperienze diverse (orchestrazione diversa).'
    },
    {
      icon: '🔒',
      title: 'Quando valuti privacy',
      description: 'Conta l\'orchestrazione (dove vanno i dati) e la location (cloud vs locale).'
    },
    {
      icon: '💳',
      title: 'Quando paghi',
      description: 'Spesso paghi l\'orchestrazione (memoria, connettori) non solo il modello.'
    },
  ];

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {implications.map((item, index) => (
        <motion.div
          key={item.title}
          className="glass-card p-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.03 }}
        >
          <span className="text-2xl">{item.icon}</span>
          <h5 className="font-medium text-sm text-[var(--text-primary)] mt-2 mb-1">
            {item.title}
          </h5>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            {item.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

// Quick comparison box: GPT vs ChatGPT
export function ModelVsProduct() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="glass-card p-6 border-l-4 border-[var(--accent-primary)]"
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
    >
      <h4 className="font-semibold text-[var(--text-primary)] mb-4">
        La confusione più comune
      </h4>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[var(--bg-elevated)]">
          <p className="text-sm text-[var(--text-muted)] mb-1">"Uso ChatGPT"</p>
          <p className="font-medium text-[var(--text-primary)]">→ Prodotto completo</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">Interfaccia + orchestrazione + modello</p>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-elevated)]">
          <p className="text-sm text-[var(--text-muted)] mb-1">"Uso GPT-5"</p>
          <p className="font-medium text-[var(--text-primary)]">→ Solo il modello</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">Il "motore" che genera le risposte</p>
        </div>
      </div>
    </motion.div>
  );
}
