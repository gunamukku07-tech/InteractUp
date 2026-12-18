import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Handshake, Heart, Mic, X } from 'lucide-react';
import {
  IMPACT_METRICS,
  IMPACT_MILESTONES,
  IMPACT_PILLARS,
} from '../config/homeEcosystemData';
import { useSound } from '../controllers/SoundController';
import { useVortexRedirect } from '../controllers/VortexRedirectController';
import { GOOGLE_FORM_URL, WHATSAPP_GROUP_URL } from '../config/externalLinks';

interface OurImpactModalProps {
  open: boolean;
  onClose: () => void;
}

const PILLAR_ICONS = [Mic, Handshake, Briefcase, Heart] as const;

export const OurImpactModal: React.FC<OurImpactModalProps> = ({ open, onClose }) => {
  const { playSound } = useSound();
  const { redirectWithVortex } = useVortexRedirect();
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSound('modalClose');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, playSound]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="InteractUp National Impact & Brand Legacy"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playSound('modalClose');
              onClose();
            }}
            className="absolute inset-0 bg-[#111322]/75 backdrop-blur-sm"
          />
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[26px] border border-[rgba(23,24,21,0.14)] bg-[#FAF8F4] p-6 text-[#171815] shadow-[0_28px_72px_rgba(11,14,26,0.45)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(23,24,21,0.10)] pb-4">
              <div>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C97A4E]">
                  Institutional Impact &amp; Brand Report
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#171815] sm:text-2xl">
                  InteractUp National Impact &amp; Brand Legacy
                </h3>
                <p className="mt-0.5 text-xs text-[#777386]">
                  Pan-India Ecosystem Across 6,000+ Members &amp; 45+ Campuses — Audited Execution, Leadership &amp; Industry Collaboration
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound('modalClose');
                  onClose();
                }}
                aria-label="Close impact modal"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(23,24,21,0.14)] bg-white text-[#171815] hover:bg-[#171815] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Hero Dark Banner */}
            <div className="mt-5 rounded-2xl bg-[#141928] p-6 text-white">
              <span className="inline-block rounded-full border border-[#F0C24B]/40 bg-[#F0C24B]/15 px-3 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FBE29D]">
                Global Movement • 6,000+ Voices
              </span>
              <h4 className="mt-3 font-display text-xl font-extrabold uppercase tracking-[-0.01em] sm:text-2xl">
                Where Nervous Talkers Become National Leaders.
              </h4>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/75 sm:text-sm">
                InteractUp was born with a singular mission: to eradicate stage anxiety, dismantle transactional networking, and build a peer-led sanctuary where college students, young MBAs, and aspiring professionals discover the power of their voice.
              </p>
            </div>

            {/* 01 / Verifiable Scale */}
            <div className="mt-6">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#58B8A2]">
                01 / Verifiable Scale
              </p>
              <h4 className="mt-0.5 font-display text-lg font-bold text-[#171815]">
                National Footprint &amp; Ecosystem Metrics
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {IMPACT_METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-[rgba(23,24,21,0.10)] bg-white p-4"
                  >
                    <p className="font-display text-2xl font-extrabold text-[#171815]">
                      {m.value}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#29253B]">
                      {m.label}
                    </p>
                    <p className="mt-1 text-[11px] text-[#777386]">{m.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 02 / Institutional Foundations */}
            <div className="mt-6">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#58B8A2]">
                02 / Institutional Foundations
              </p>
              <h4 className="mt-0.5 font-display text-lg font-bold text-[#171815]">
                The Goodwill Pillars of InteractUp
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {IMPACT_PILLARS.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-[rgba(23,24,21,0.10)] bg-white p-4"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5F0FF] text-[#6D4AFF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h5 className="mt-2.5 font-display text-sm font-bold text-[#171815]">
                        {pillar.title}
                      </h5>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#777386]">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 03 / Institutional Track Record */}
            <div className="mt-6">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#58B8A2]">
                03 / Institutional Track Record
              </p>
              <h4 className="mt-0.5 font-display text-lg font-bold text-[#171815]">
                Landmark Milestones &amp; Hall of Fame
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {IMPACT_MILESTONES.map((ms) => (
                  <div
                    key={ms.title}
                    className="rounded-2xl border border-[rgba(23,24,21,0.10)] bg-white p-4"
                  >
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#C97A4E]">
                      <Award className="h-3 w-3" />
                      {ms.kicker}
                    </span>
                    <h5 className="mt-1.5 font-display text-sm font-bold text-[#171815]">
                      {ms.title}
                    </h5>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#777386]">
                      {ms.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 04 / Member Outcomes */}
            <div className="mt-6">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#58B8A2]">
                04 / Member Outcomes
              </p>
              <h4 className="mt-0.5 font-display text-lg font-bold text-[#171815]">
                Voices of Transformation
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    quote:
                      'In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting.',
                    name: 'Arjun S.',
                    role: 'MBA Student, Class of 2026',
                  },
                  {
                    quote:
                      'Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.',
                    name: 'Rhea K.',
                    role: 'Undergraduate Leader, Delhi Chapter',
                  },
                  {
                    quote:
                      'The Connect Circles saved my mental health during placement season. Having a group of 5,000 supportive peers behind you makes you unstoppable.',
                    name: 'Tanvi M.',
                    role: 'Core Committee Member',
                  },
                ].map((v) => (
                  <div
                    key={v.name}
                    className="flex flex-col justify-between rounded-2xl border border-[rgba(23,24,21,0.10)] bg-white p-4"
                  >
                    <p className="text-[11px] leading-relaxed text-[#55545D]">
                      &ldquo;{v.quote}&rdquo;
                    </p>
                    <div className="mt-3 border-t border-[rgba(23,24,21,0.08)] pt-2.5">
                      <p className="font-display text-xs font-bold text-[#171815]">
                        {v.name}
                      </p>
                      <p className="text-[10px] text-[#777386]">{v.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[rgba(23,24,21,0.10)] bg-white p-5 text-center">
              <h4 className="font-display text-base font-bold text-[#171815]">
                Ready to Experience the Movement?
              </h4>
              <p className="mt-1 text-xs text-[#777386]">
                Join 6,000+ ambitious students across India. Participate in our next impromptu speaking challenge or bring an InteractUp chapter to your college.
              </p>
              <div className="mt-3.5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    redirectWithVortex(
                      WHATSAPP_GROUP_URL,
                      'whatsapp',
                      'Entering InteractUp WhatsApp...'
                    );
                  }}
                  className="rounded-xl bg-[#171815] px-4 py-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] text-white hover:bg-[#2E3546]"
                >
                  Join Community
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    redirectWithVortex(
                      GOOGLE_FORM_URL,
                      'form',
                      'Opening Chapter Partner Form...'
                    );
                  }}
                  className="rounded-xl bg-[#6D4AFF] px-4 py-2 font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] text-white hover:bg-[#5B38EE]"
                >
                  Partner / Start a Chapter
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
