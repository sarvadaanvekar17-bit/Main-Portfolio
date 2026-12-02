import { motion } from 'framer-motion';
import { Bot, Cpu, Send, Sliders, Sparkles, TerminalSquare } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AI_TWIN_PRESETS } from '../data/portfolioData';
import { playChime, playSparkChord } from '../utils/sound';

const TOKEN_STYLES = [
  { background: 'rgba(133, 139, 104, 0.25)', borderColor: 'rgba(133, 139, 104, 0.5)' },
  { background: 'rgba(169, 174, 145, 0.2)', borderColor: 'rgba(169, 174, 145, 0.45)' },
  { background: 'rgba(217, 203, 179, 0.2)', borderColor: 'rgba(217, 203, 179, 0.45)' },
];

function generateTwinReply(query) {
  const q = query.toLowerCase();
  if (q.includes('hire') || q.includes('team') || q.includes('strength') || q.includes('why')) {
    return { answer: AI_TWIN_PRESETS[0].answer, sources: AI_TWIN_PRESETS[0].sources };
  }
  if (q.includes('stack') || q.includes('react') || q.includes('python') || q.includes('tech') || q.includes('backend')) {
    return { answer: AI_TWIN_PRESETS[1].answer, sources: AI_TWIN_PRESETS[1].sources };
  }
  if (q.includes('playground') || q.includes('design') || q.includes('ui') || q.includes('color')) {
    return { answer: AI_TWIN_PRESETS[2].answer, sources: AI_TWIN_PRESETS[2].sources };
  }
  if (q.includes('next') || q.includes('learn') || q.includes('future') || q.includes('ai')) {
    return { answer: AI_TWIN_PRESETS[3].answer, sources: AI_TWIN_PRESETS[3].sources };
  }
  if (q.includes('contact') || q.includes('email') || q.includes('reach')) {
    return {
      answer:
        "You can reach Sarvada directly via the Contact Playground below, copy her email in one click from the Hero, or press Ctrl+K to open the quick-action palette!",
      sources: ['Contact_Hub.jsx'],
    };
  }
  return {
    answer:
      "Great question! Sarvada is a CS Engineering graduate focused on Full Stack development (React, JavaScript, CSS3, Node.js, FastAPI, PostgreSQL) and AI engineering (RAG, streaming LLM UIs, structured outputs). Try asking about her stack, projects like SynthMind Studio, or why teams enjoy working with her!",
    sources: ['Profile_Summary.md', 'Projects_Index.js'],
  };
}

export function AiLabSection({ soundEnabled }) {
  const [activeTab, setActiveTab] = useState('twin');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hey there! I'm Sarvada's local AI Twin. Pick a prompt below or ask anything about her CS background, full-stack projects, or AI engineering interests.",
      sources: ['Playground_Context.md'],
      tokPerSec: 68,
    },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const streamTimerRef = useRef(null);

  const [samplePrompt, setSamplePrompt] = useState('Sarvada builds playful full-stack AI interfaces');
  const [hoveredTokenIdx, setHoveredTokenIdx] = useState(2);
  const [temperature, setTemperature] = useState(0.7);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) window.clearInterval(streamTimerRef.current);
    };
  }, []);

  const streamResponse = (question, preset) => {
    if (isStreaming) return;
    playChime(soundEnabled, 587.33);

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: question };
    const reply = preset ?? generateTwinReply(question);
    const botId = `a-${Date.now() + 1}`;
    const words = reply.answer.split(' ');
    const speed = 58 + Math.floor(Math.random() * 18);

    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: botId, role: 'assistant', text: '', sources: reply.sources, tokPerSec: speed },
    ]);
    setIsStreaming(true);

    let index = 0;
    streamTimerRef.current = window.setInterval(() => {
      index += 1;
      const slice = words.slice(0, index).join(' ');
      setMessages((prev) => prev.map((m) => (m.id === botId ? { ...m, text: slice } : m)));
      if (index >= words.length) {
        if (streamTimerRef.current) window.clearInterval(streamTimerRef.current);
        streamTimerRef.current = null;
        setIsStreaming(false);
        playSparkChord(soundEnabled);
      }
    }, 28);
  };

  const handleAskSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;
    setInput('');
    streamResponse(trimmed);
  };

  const tokens = samplePrompt
    .trim()
    .split(/(\s+)/)
    .filter((t) => t.trim().length > 0)
    .flatMap((word) => {
      if (word.length > 8 && word.includes('-')) {
        return word.split('-').map((p, idx) => (idx === 0 ? p : `-${p}`));
      }
      return [word];
    });

  const nextTokenCandidates =
    temperature < 0.45
      ? [
          { token: 'with', prob: 64 },
          { token: 'that', prob: 24 },
          { token: 'quickly', prob: 12 },
        ]
      : temperature < 0.85
      ? [
          { token: 'that', prob: 42 },
          { token: 'powered', prob: 35 },
          { token: 'delight', prob: 23 },
        ]
      : [
          { token: '✨', prob: 39 },
          { token: 'delightfully', prob: 33 },
          { token: 'fearlessly', prob: 28 },
        ];

  return (
    <section id="ai-lab" className="container section gsap-reveal">
      <div className="section-header">
        <div className="gsap-stagger-head">
          <div className="section-badge" style={{ borderColor: 'rgba(217, 203, 179,0.38)', color: 'var(--accent)' }}>
            <Bot size={14} />
            <span>04 / INTERACTIVE AI LAB</span>
          </div>
          <h2 className="section-title">
            Where full-stack UX meets <span className="text-gradient">AI curiosity</span>
          </h2>
          <p className="section-subtitle">
            Two interactive micro-experiments built directly into the portfolio: chat with a simulated streaming AI Twin or inspect live tokenization &amp; attention weights.
          </p>
        </div>

        <div className="segmented-bar">
          <button
            type="button"
            onClick={() => {
              setActiveTab('twin');
              playChime(soundEnabled, 523.25);
            }}
            className={`segmented-btn ${activeTab === 'twin' ? 'segmented-btn--active' : ''}`}
          >
            {activeTab === 'twin' && <motion.span layoutId="ailab-tab" className="segmented-pill-bg" />}
            <span className="segmented-label">
              <TerminalSquare size={14} />
              <span>Ask AI Twin</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('tokenizer');
              playChime(soundEnabled, 659.25);
            }}
            className={`segmented-btn ${activeTab === 'tokenizer' ? 'segmented-btn--active' : ''}`}
          >
            {activeTab === 'tokenizer' && <motion.span layoutId="ailab-tab" className="segmented-pill-bg" />}
            <span className="segmented-label">
              <Cpu size={14} />
              <span>Token &amp; Attention Toy</span>
            </span>
          </button>
        </div>
      </div>

      <div className="glass-panel gradient-ring ailab-shell">
        <div className="sandbox-bar">
          <span className="mono-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--secondary)' }}>
            <Sparkles size={14} style={{ color: 'var(--accent)' }} />
            {activeTab === 'twin'
              ? 'streaming-rag-twin.sim · Local zero-API simulation'
              : 'attention-visualizer.sim · Interactive transformer intuition'}
          </span>
          <span className="sandbox-chip">Client-Side Sandbox</span>
        </div>

        {activeTab === 'twin' ? (
          <div className="ailab-grid">
            <div className="ailab-sidebar">
              <div className="mono-tag" style={{ color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Quick Recruiter Prompts
              </div>
              <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {AI_TWIN_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    disabled={isStreaming}
                    onClick={() =>
                      streamResponse(preset.question, {
                        answer: preset.answer,
                        sources: preset.sources,
                      })
                    }
                    className="prompt-btn"
                  >
                    <span>{preset.label}</span>
                    <Sparkles size={14} style={{ color: 'var(--accent)' }} />
                  </button>
                ))}
              </div>
              <p style={{ marginTop: '1rem', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Simulates chunked token streaming &amp; citation grounding — the exact UX pattern I build in full-stack AI apps.
              </p>
            </div>

            <div className="ailab-chat">
              <div className="chat-scroll">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`chat-row ${msg.role === 'user' ? 'chat-row--user' : 'chat-row--bot'}`}
                  >
                    <div className={`chat-bubble ${msg.role === 'user' ? 'chat-bubble--user' : 'chat-bubble--bot'}`}>
                      {msg.text}
                    </div>

                    {msg.role === 'assistant' && msg.sources && (
                      <div style={{ marginTop: '0.4rem', display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
                        {msg.sources.map((src) => (
                          <span key={src} className="tech-tag mono-tag" style={{ color: 'var(--secondary)' }}>
                            {src}
                          </span>
                        ))}
                        {msg.tokPerSec && (
                          <span className="mono-tag" style={{ color: 'var(--text-muted)' }}>
                            · {msg.tokPerSec} tok/s
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <form onSubmit={handleAskSubmit} className="chat-form">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Sarvada's stack, AI projects, or why hire her..."
                  className="field-input"
                />
                <button
                  type="submit"
                  disabled={isStreaming || !input.trim()}
                  className="btn-primary"
                  style={{ borderRadius: '0.95rem', padding: '0.68rem 1rem' }}
                >
                  <Send size={15} />
                  <span className="hide-mobile">Stream</span>
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="tokenizer-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label htmlFor="ailab-prompt" className="mono-tag" style={{ display: 'block', color: 'var(--secondary)', textTransform: 'uppercase' }}>
                  1. Edit prompt to tokenize live
                </label>
                <input
                  id="ailab-prompt"
                  type="text"
                  value={samplePrompt}
                  onChange={(e) => setSamplePrompt(e.target.value)}
                  className="field-input"
                  style={{ marginTop: '0.5rem' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono-tag" style={{ color: 'var(--secondary)', textTransform: 'uppercase' }}>
                    2. Hover any token to inspect self-attention
                  </span>
                  <span className="mono-tag" style={{ color: 'var(--accent)' }}>
                    {tokens.length} tokens
                  </span>
                </div>

                <div className="token-box" style={{ marginTop: '0.75rem' }}>
                  {tokens.map((tok, i) => {
                    const isFocused = hoveredTokenIdx === i;
                    const distance = hoveredTokenIdx === null ? 0 : Math.abs(hoveredTokenIdx - i);
                    const attn = hoveredTokenIdx === null ? 0.4 : Math.max(0.18, 1 - distance * 0.22);
                    const palette = TOKEN_STYLES[i % TOKEN_STYLES.length];

                    return (
                      <button
                        key={`${tok}-${i}`}
                        type="button"
                        onMouseEnter={() => {
                          setHoveredTokenIdx(i);
                          playChime(soundEnabled, 440 + i * 35, 0.05);
                        }}
                        onFocus={() => setHoveredTokenIdx(i)}
                        style={{
                          ...palette,
                          opacity: isFocused ? 1 : 0.45 + attn * 0.55,
                        }}
                        className={`token-chip ${isFocused ? 'token-chip--focused' : ''}`}
                      >
                        <span>{tok}</span>
                        <span style={{ marginLeft: '0.4rem', fontSize: '0.65rem', opacity: 0.72 }}>
                          {Math.round(attn * 100)}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '1.1rem',
                border: '1px solid rgba(48, 61, 50,0.1)',
                background: 'color-mix(in srgb, var(--surface) 72%, transparent)',
                padding: '1.25rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--secondary)', fontWeight: 600 }}>
                    <Sliders size={14} style={{ color: 'var(--primary)' }} />
                    Sampling Temperature
                  </span>
                  <span className="tech-tag mono-tag" style={{ color: 'var(--accent)', background: 'rgba(133, 139, 104,0.2)' }}>
                    {temperature.toFixed(1)}
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="1.2"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  style={{ width: '100%', marginTop: '0.75rem', accentColor: '#858B68' }}
                />

                <div className="mono-tag" style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.65rem' }}>
                  <span>0.0 Deterministic</span>
                  <span>0.7 Balanced</span>
                  <span>1.2 Creative</span>
                </div>

                <div style={{ marginTop: '1.25rem' }}>
                  <div className="mono-tag" style={{ color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Simulated Next-Token Probabilities
                  </div>
                  <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {nextTokenCandidates.map((cand) => (
                      <div key={cand.token}>
                        <div className="mono-tag" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                          <span>&quot;{cand.token}&quot;</span>
                          <span style={{ color: 'var(--secondary)' }}>{cand.prob}%</span>
                        </div>
                        <div className="prob-track">
                          <motion.div
                            animate={{ width: `${cand.prob}%` }}
                            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                            className="prob-fill"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <p style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(48, 61, 50,0.1)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Visualizing concepts like tokenization, attention proximity, and temperature sampling helps teams reason clearly about LLM behavior.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
