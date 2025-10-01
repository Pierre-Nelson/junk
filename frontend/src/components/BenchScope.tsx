import React, { useEffect, useRef, useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Language } from '../App';
import { getTranslation } from '../translations';
import { Msg, postChatStream } from '@/api/http';
import './BenchScope.css';

type Role = 'system' | 'user' | 'assistant';

/** Remove footnote-like citations: [file.pdf#page=…], [source: …], 【…】, (citations: …) */
function stripCitations(text: string): string {
  return text
    .replace(/(?:\s*\[\s*[^\]\s]+\.pdf(?:#[^\]\s]+)?\s*\])+/gi, '')          // [something.pdf#page=…] (one or many)
    .replace(/\s*\[\s*(?:source|sources|citation|citations)\s*:[^\]]*\]/gi, '') // [source: …]
    .replace(/\s*【[^】]+】/g, '')                                             // 【 … 】
    .replace(/\s*\(citations?:.*?\)\s*$/gi, '')                               // (citations: …)
    .trim();
}

function MessageBubble({ role, content }: { role: Role; content: string }) {
  const isUser = role === 'user';
  const isAssistant = role === 'assistant';
  return (
    <div
      className={`bs-row ${isUser ? 'bs-row--end' : 'bs-row--start'}`}
      role="article"
      aria-label={isUser ? 'User message' : 'Assistant message'}
    >
      <div className={`bs-bubble ${isUser ? 'bs-bubble--user' : 'bs-bubble--assistant'}`}>
        {content || (isAssistant ? '…' : '')}
      </div>
    </div>
  );
}

interface BenchScopeProps {
  language: Language;
}

export default function BenchScope({ language }: BenchScopeProps) {
  const t = getTranslation(language);

  // Chat state
  const [history, setHistory] = useState<Msg[]>([
    {
      role: 'assistant',
      content:
        t.benchscope?.greeting ??
        (language === 'fr'
          ? "Bonjour ! Comment puis-je vous aider aujourd'hui ?"
          : 'Hello! How can I assist you today?'),
    },
  ]);
  const [assistantDraft, setAssistantDraft] = useState('');
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Keep focus stable and scroll only the transcript container
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const transcriptRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Run after first paint; guard for environments/tools that stub window
    const doScroll = () => {
      try {
        if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
          window.scrollTo(0, 0); // no smooth behavior -> no layout nudge
        }
      } catch {
        // no-op
      }
    };

    // Use rAF so we don't race with layout/paint
    const id = requestAnimationFrame(doScroll);
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
  // When arriving on BenchScope, always show the top of the page.
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);
  // Always keep the transcript scrolled to bottom (inside the container)
  useEffect(() => {
    const el = transcriptRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight; // no smooth behavior -> avoids page nudge
  }, [history, assistantDraft]);

  async function onSend(userText: string) {
    const text = userText.trim();
    if (!text || isSending) return;

    setError(null);
    setIsSending(true);
    setAssistantDraft('');

    const nextHistory: Msg[] = [...history, { role: 'user', content: text }];
    setHistory(nextHistory);

    try {
      let acc = '';
      for await (const chunk of postChatStream(nextHistory)) {
        acc += chunk;
        setAssistantDraft(stripCitations(acc)); // live typing, cleaned
      }
      const clean = stripCitations(acc);
      setHistory([...nextHistory, { role: 'assistant', content: clean }]);
      setAssistantDraft('');
    } catch (e: any) {
      setAssistantDraft('');
      setError(e?.message ?? 'Chat failed');
    } finally {
      setIsSending(false);
      // return focus to textarea without scrolling window
      inputRef.current?.focus({ preventScroll: true });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const toSend = input;
    setInput('');
    void onSend(toSend);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const toSend = input.trim();
      if (toSend) {
        setInput('');
        void onSend(toSend);
      }
    }
  }

  const suggestions =
    language === 'fr'
      ? [
          {
            label: 'Développement de la stratégie IA',
            prompt:
              'Nous voulons une feuille de route de stratégie IA de 90 jours. Dresse un plan par phases avec jalons clairs et mesures de succès.',
          },
          {
            label: 'Modernisation de systèmes hérités',
            prompt:
              'Propose une approche de modernisation pour nos systèmes hérités, y compris priorisation, risques, coûts, et résultats attendus.',
          },
          {
            label: 'Planification des acquisitions',
            prompt:
              'Aide-moi à structurer une stratégie d’approvisionnement pour un programme de plateforme de données/IA.',
          },
          {
            label: 'Évaluation des risques IA',
            prompt:
              'Fais une évaluation de risques IA (sécurité, confidentialité, biais, explicabilité) et propose des mitigations.',
          },
        ]
      : [
          {
            label: 'AI Strategy Development',
            prompt:
              'We need a 90-day AI strategy roadmap. Lay out phased work, milestones, owners, and measurable outcomes.',
          },
          {
            label: 'Legacy System Modernization',
            prompt:
              'Propose a modernization approach for legacy systems—priorities, risks, cost ballparks, and expected outcomes.',
          },
          {
            label: 'Procurement Planning',
            prompt:
              'Help me structure a procurement strategy for a data/AI platform program.',
          },
          {
            label: 'AI Risk Assessment',
            prompt:
              'Perform an AI risk assessment (security, privacy, bias, explainability) and recommend mitigations.',
          },
        ];

  function handleSuggestion(prompt: string) {
    if (isSending) return;
    setInput('');
    void onSend(prompt);
  }

  return (
    <div className="hb-wrap">
      <div className="hb-container">
        {/* Branding Header */}
        <div className="hb-header">
          <div className="hb-logoRow">
            {/* Logo SVG */}
            <div className="hb-logo">
              <svg
                width="80"
                height="80"
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="hb-logoShadow"
              >
                <circle cx="40" cy="40" r="8" fill="#475569" opacity="0.9" />
                <circle cx="40" cy="40" r="5" fill="#0891b2" opacity="0.7" />
                <circle cx="20" cy="20" r="4" fill="#0891b2" opacity="0.8" />
                <circle cx="60" cy="20" r="4" fill="#475569" opacity="0.8" />
                <circle cx="20" cy="60" r="4" fill="#475569" opacity="0.8" />
                <circle cx="60" cy="60" r="4" fill="#0891b2" opacity="0.8" />
                <circle cx="40" cy="15" r="3" fill="#475569" opacity="0.6" />
                <circle cx="40" cy="65" r="3" fill="#0891b2" opacity="0.6" />
                <circle cx="15" cy="40" r="3" fill="#0891b2" opacity="0.6" />
                <circle cx="65" cy="40" r="3" fill="#475569" opacity="0.6" />
                <defs>
                  <linearGradient id="connectionGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0891b2" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#475569" stopOpacity="0.6" />
                  </linearGradient>
                  <linearGradient id="connectionGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#475569" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#0891b2" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                <path
                  d="M32 32L20 20M48 32L60 20M32 48L20 60M48 48L60 60"
                  stroke="url(#connectionGrad1)"
                  strokeWidth="2"
                  opacity="0.8"
                />
                <path
                  d="M40 32L40 15M40 48L40 65M32 40L15 40M48 40L65 40"
                  stroke="url(#connectionGrad2)"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
                <path
                  d="M24 20L36 15M56 20L44 15M24 60L36 65M56 60L44 65"
                  stroke="#0891b2"
                  strokeWidth="1"
                  opacity="0.4"
                />
                <circle cx="40" cy="40" r="8" fill="none" stroke="#0891b2" strokeWidth="0.5" opacity="0.3">
                  <animate attributeName="r" values="8;12;8" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.3;0.1;0.3" dur="3s" repeatCount="indefinite" />
                </circle>
              </svg>
            </div>
            {/* Name */}
            <div className="hb-name">
              <div className="hb-nameRow">
                <span className="hb-nameHustle">Hustle</span>
                <span className="hb-nameBench">Bench</span>
              </div>
              <div className="hb-accent" />
            </div>
          </div>

          {/* Tagline + Title */}
          <div className="hb-tagline">{t.footer.tagline}</div>
          <div className="hb-headings">
            <h1 className="hb-h1">{t.benchscope.title}</h1>
            <p className="hb-sub1">{t.benchscope.subtitle}</p>
            <p className="hb-sub2">{t.benchscope.description}</p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="hb-disclaimer">
          <Card className="hb-card hb-card--warn">
            <div className="hb-warnRow">
              <div className="hb-warnDot">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="hb-warnIcon">
                  <path
                    d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <h3 className="hb-warnTitle">{language === 'en' ? 'Important Disclaimer' : 'Avis Important'}</h3>
                <p className="hb-warnText">{t.benchscope.disclaimer}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Agent Card (chat UI) */}
        <Card className="hb-card hb-card--main">
          <div className="hb-cardBody">
            <div className="hb-cardIntro">
              <h3 className="hb-cardTitle">{language === 'en' ? 'BenchScope AI Agent' : 'Agent IA BenchScope'}</h3>
              <p className="hb-cardSubtitle">
                {language === 'en'
                  ? 'Interact with our Azure AI Foundry-powered agent for personalized consulting insights.'
                  : 'Interagissez avec notre agent alimenté par Azure AI Foundry pour des perspectives de conseil personnalisées.'}
              </p>
            </div>

            {/* Chat transcript */}
            <main ref={transcriptRef} className="bs-transcript" aria-live="polite" aria-busy={isSending}>
              {history.map((m, idx) => (
                <MessageBubble key={idx} role={m.role as Role} content={m.content} />
              ))}
              {assistantDraft && <MessageBubble role="assistant" content={assistantDraft} />}
            </main>

            {/* Error */}
            {error && (
              <div className="bs-error" role="alert">
                {error}
              </div>
            )}

            {/* Composer */}
            <form className="bs-composer" onSubmit={handleSubmit}>
              <textarea
                ref={inputRef}
                className="bs-input"
                rows={3}
                placeholder={language === 'fr' ? 'Décrivez votre défi…' : 'Describe your challenge…'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Message input"
                disabled={isSending}
              />
              <button
                type="submit"
                className="bs-send"
                onMouseDown={(e) => e.preventDefault()} // keep focus in textarea; avoid nudge
                disabled={isSending || !input.trim()}
                aria-label="Send message"
              >
                {isSending ? (language === 'fr' ? 'Envoi…' : 'Sending…') : language === 'fr' ? 'Envoyer' : 'Send'}
              </button>
            </form>

            {/* Suggestions */}
            <div className="hb-suggest">
              <div className="hb-suggestTitle">{language === 'fr' ? 'Essayez de demander :' : 'Try asking about:'}</div>
              <div className="hb-suggestRow">
                {suggestions.map((s) => (
                  <Button
                    key={s.label}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleSuggestion(s.prompt)}
                    disabled={isSending}
                    className="hb-suggestBtn"
                  >
                    {s.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Footer info */}
        <div className="hb-footer">
          <Card className="hb-card hb-card--footer">
            <p className="hb-footerText">
              <strong>BenchScope</strong> {t.benchscope.footerInfo}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
