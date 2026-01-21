'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// Main player cards - all info visible, no expandable panels
export function PlayerCards() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const players = [
    {
      id: 'openai',
      name: 'OpenAI',
      icon: '🟢',
      tagline: 'Il pioniere',
      product: 'ChatGPT',
      users: '900M+ utenti/settimana',
      models: 'GPT-5.2 · GPT-5.2 Thinking · o1/o3',
      tiers: 'Free $0 · Go $8 · Plus $20 · Pro $200',
      strength: 'Ecosistema più completo',
      weakness: 'Prezzi in aumento',
      color: '#10a37f'
    },
    {
      id: 'anthropic',
      name: 'Anthropic',
      icon: '🟤',
      tagline: 'Sicurezza prima di tutto',
      product: 'Claude',
      users: 'Forte tra developer',
      models: 'Opus 4.5 · Sonnet 4.5 · Haiku 4',
      tiers: 'Free $0 · Pro $20 · Max $100',
      strength: 'Eccellente coding e documenti lunghi',
      weakness: 'Ecosistema meno ricco',
      color: '#d4a574'
    },
    {
      id: 'google',
      name: 'Google DeepMind',
      icon: '🔵',
      tagline: 'Il gigante',
      product: 'Gemini',
      users: '650M+ utenti/mese',
      models: 'Gemini 3 Pro · Flash · Deep Think',
      tiers: 'Free $0 · AI Pro $20 · Ultra $250',
      strength: 'Integrazione Google Workspace',
      weakness: 'Percepito come "secondo"',
      color: '#4285f4'
    },
    {
      id: 'meta',
      name: 'Meta',
      icon: '🔷',
      tagline: 'La scommessa open source',
      product: 'Llama 4',
      users: 'Open source',
      models: 'Scout 109B · Maverick 400B · Behemoth 2T',
      tiers: 'Meta AI · HuggingChat · Ollama (gratis)',
      strength: 'Gratuito, privacy totale',
      weakness: 'Richiede competenze tecniche',
      color: '#0668e1'
    },
  ];

  return (
    <div ref={ref} className="grid md:grid-cols-2 gap-4">
      {players.map((player, index) => (
        <motion.div
          key={player.id}
          className="glass-card p-5"
          style={{ borderTop: `3px solid ${player.color}` }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: index * 0.1 }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">{player.icon}</span>
            <div>
              <h4 className="font-semibold text-[var(--text-primary)]">{player.name}</h4>
              <p className="text-xs text-[var(--text-muted)]">{player.tagline}</p>
            </div>
          </div>

          {/* Product badge */}
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-1 rounded text-xs font-medium" style={{ backgroundColor: `${player.color}20`, color: player.color }}>
              {player.product}
            </span>
            <span className="text-xs text-[var(--text-muted)]">{player.users}</span>
          </div>

          {/* Models & Tiers */}
          <div className="space-y-2 mb-3 text-xs">
            <p className="text-[var(--text-secondary)]">
              <span className="text-[var(--text-muted)]">Modelli:</span> {player.models}
            </p>
            <p className="text-[var(--text-secondary)]">
              <span className="text-[var(--text-muted)]">Piani:</span> {player.tiers}
            </p>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="space-y-1 pt-2 border-t border-[var(--border-subtle)]">
            <p className="text-xs text-green-600">✓ {player.strength}</p>
            <p className="text-xs text-red-500">✗ {player.weakness}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Secondary players
export function SecondaryPlayers() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const players = [
    { name: 'Mistral', flag: '🇫🇷', desc: 'Alternativa europea, modelli efficienti', url: 'chat.mistral.ai' },
    { name: 'xAI (Grok)', flag: '🇺🇸', desc: 'Di Elon Musk, integrato in X/Twitter', url: 'x.com' },
    { name: 'DeepSeek', flag: '🇨🇳', desc: 'Prestazioni GPT-4 a frazione del costo', url: 'deepseek.com', warning: true },
    { name: 'Qwen', flag: '🇨🇳', desc: 'Alibaba, ottimo multilingua', url: 'qwen.ai' },
  ];

  return (
    <div ref={ref}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {players.map((player, index) => (
          <motion.div
            key={player.name}
            className="glass-card p-4 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.05 }}
          >
            <span className="text-xl">{player.flag}</span>
            <h5 className="font-semibold text-sm text-[var(--text-primary)] mt-2">{player.name}</h5>
            <p className="text-xs text-[var(--text-muted)] mt-1">{player.desc}</p>
            {player.warning && (
              <span className="inline-block mt-2 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">
                ⚠️ Censura su temi sensibili
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Local models setup - two static cards side by side
export function LocalModelsGuide() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className="space-y-6">
      {/* Two tools side by side */}
      <div className="grid md:grid-cols-2 gap-4">
        <motion.div
          className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <h5 className="font-semibold text-[var(--text-primary)] mb-3">Ollama</h5>
          <p className="text-xs text-[var(--text-muted)] mb-3">Per chi preferisce il terminale</p>
          <ol className="space-y-1 text-sm text-[var(--text-secondary)] mb-4">
            <li>1. Scarica da ollama.ai</li>
            <li>2. Apri il terminale</li>
            <li>3. Scrivi il comando sotto</li>
          </ol>
          <div className="p-2 rounded bg-[var(--bg-elevated)] font-mono text-sm">
            <code className="text-[var(--accent-primary)]">ollama run llama3.2</code>
          </div>
        </motion.div>

        <motion.div
          className="glass-card p-5"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          <h5 className="font-semibold text-[var(--text-primary)] mb-3">LM Studio</h5>
          <p className="text-xs text-[var(--text-muted)] mb-3">Per chi preferisce interfaccia grafica</p>
          <ol className="space-y-1 text-sm text-[var(--text-secondary)]">
            <li>1. Scarica da lmstudio.ai</li>
            <li>2. Apri l&apos;applicazione</li>
            <li>3. Sfoglia il catalogo modelli</li>
            <li>4. Clicca per scaricare e avviare</li>
          </ol>
        </motion.div>
      </div>

      {/* Hardware requirements - compact */}
      <div className="glass-card p-4">
        <h5 className="font-semibold text-sm text-[var(--text-primary)] mb-2">Requisiti hardware indicativi</h5>
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="p-2 rounded bg-[var(--bg-elevated)]">
            <p className="font-medium text-[var(--text-primary)]">7B parametri</p>
            <p className="text-[var(--text-muted)]">8 GB RAM · CPU</p>
          </div>
          <div className="p-2 rounded bg-[var(--bg-elevated)]">
            <p className="font-medium text-[var(--text-primary)]">13B parametri</p>
            <p className="text-[var(--text-muted)]">16 GB RAM · 8 GB GPU</p>
          </div>
          <div className="p-2 rounded bg-[var(--bg-elevated)]">
            <p className="font-medium text-[var(--text-primary)]">70B parametri</p>
            <p className="text-[var(--text-muted)]">32+ GB RAM · 24+ GPU</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Benchmarks explanation
export function BenchmarksExplained() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const benchmarks = [
    { name: 'MMLU', desc: 'Quiz multidisciplinari', category: 'Linguistico' },
    { name: 'GPQA Diamond', desc: 'Domande livello PhD', category: 'Linguistico' },
    { name: 'LMArena Elo', desc: 'Voti ciechi di utenti reali', category: 'Linguistico' },
    { name: 'HumanEval', desc: 'Problemi di programmazione', category: 'Coding' },
    { name: 'SWE-bench', desc: 'Bug reali da GitHub', category: 'Coding' },
  ];

  return (
    <div ref={ref}>
      <div className="grid md:grid-cols-2 gap-3 mb-4">
        {benchmarks.map((b, i) => (
          <motion.div
            key={b.name}
            className="flex items-center gap-3 p-3 rounded-lg bg-[var(--bg-elevated)]"
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.05 }}
          >
            <span className={`px-2 py-0.5 rounded text-xs ${
              b.category === 'Coding' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
            }`}>
              {b.category}
            </span>
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">{b.name}</p>
              <p className="text-xs text-[var(--text-muted)]">{b.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-card p-4 border-l-4 border-amber-500 bg-amber-50/50">
        <h5 className="font-semibold text-amber-700 mb-2">Come non farsi ingannare</h5>
        <ul className="space-y-1 text-sm text-[var(--text-secondary)]">
          <li>• I benchmark si &quot;giocano&quot;: le aziende ottimizzano per i test più citati</li>
          <li>• Non predicono il vostro caso specifico</li>
          <li>• Lo &quot;state-of-the-art&quot; dura 3-6 mesi</li>
        </ul>
        <p className="mt-3 text-sm font-medium text-amber-700">
          → L&apos;unico test che conta è quello sul vostro caso d&apos;uso reale
        </p>
      </div>
    </div>
  );
}

// When to use local vs cloud
export function LocalVsCloudDecision() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="grid md:grid-cols-2 gap-4"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <div className="glass-card p-5">
        <h5 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
          <span>💻</span> Usa modelli locali quando:
        </h5>
        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
          <li className="flex gap-2"><span>•</span> Dati estremamente sensibili</li>
          <li className="flex gap-2"><span>•</span> Nessuna connessione internet</li>
          <li className="flex gap-2"><span>•</span> Budget zero ma hardware adeguato</li>
          <li className="flex gap-2"><span>•</span> Esigenze di personalizzazione estrema</li>
        </ul>
      </div>

      <div className="glass-card p-5">
        <h5 className="font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
          <span>☁️</span> Resta su cloud quando:
        </h5>
        <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
          <li className="flex gap-2"><span>•</span> Ti serve il modello migliore in assoluto</li>
          <li className="flex gap-2"><span>•</span> Non hai hardware sufficiente</li>
          <li className="flex gap-2"><span>•</span> Vuoi Agent, connettori, memoria</li>
          <li className="flex gap-2"><span>•</span> Preferisci aggiornamenti automatici</li>
        </ul>
      </div>
    </motion.div>
  );
}
