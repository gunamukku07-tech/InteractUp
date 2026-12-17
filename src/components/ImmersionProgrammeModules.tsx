import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calculator,
  Check,
  Compass,
  Landmark,
  Layers,
  Mic2,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  CORE_COMPETENCIES,
  DELHI_LANDMARKS,
  FRAMEWORK_PILLARS,
  HIGH_ACCOUNTABILITY_STAGES,
  INTERACTUP_CREDITS_METRICS,
  LEARNING_OUTCOMES,
  MARKET_CHALLENGE_PILLARS,
  MIND_GAMES,
  MIND_GAME_CATEGORIES,
  PROGRAMME_COVERAGE,
  type MindGameCategory,
} from '../config/immersionProgramme';
import { ScrollReveal } from './motion/ScrollReveal';
import { useSound } from '../controllers/SoundController';

const LANDMARK_CARD_BG = {
  primary: 'bg-[#E5D8FF]/65 border-[#171815]/10',
  secondary: 'bg-[#C4F1DC]/65 border-[#171815]/10',
  blue: 'bg-[#FBE29D]/65 border-[#171815]/10',
} as const;

export const ImmersionProgrammeModules: React.FC = () => {
  const { playSound } = useSound();
  const [gameCategory, setGameCategory] = useState<'All' | MindGameCategory>('All');
  const [selectedGameNum, setSelectedGameNum] = useState<string>('02');
  const [showAllLandmarks, setShowAllLandmarks] = useState(false);
  const [cohortSize, setCohortSize] = useState<number>(70);
  const [durationDays, setDurationDays] = useState<number>(2);
  const [proposalRequested, setProposalRequested] = useState(false);

  const filteredGames = useMemo(() => {
    if (gameCategory === 'All') return MIND_GAMES;
    return MIND_GAMES.filter((g) => g.category === gameCategory);
  }, [gameCategory]);

  const activeGame = useMemo(() => {
    return (
      filteredGames.find((g) => g.num === selectedGameNum) ??
      filteredGames[0] ??
      MIND_GAMES[0]
    );
  }, [filteredGames, selectedGameNum]);

  const visibleLandmarks = showAllLandmarks
    ? DELHI_LANDMARKS
    : DELHI_LANDMARKS.slice(0, 4);

  const ratePerStudent = durationDays * 3000;
  const totalCohortEstimate = cohortSize * ratePerStudent;

  const formatINR = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  return (
    <div className="space-y-7">
      {/* 01 — Institutional Framework & Competencies */}
      <ScrollReveal>
        <section className="surface-card rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F0FF] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6D4AFF]">
                <Layers className="h-3 w-3" />
                01 — Institutional Immersion Framework
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-medium tracking-[-0.02em] text-[#171815] sm:text-3xl">
                Designed for Deans, IQAC & Placement Cells
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#777386] sm:text-sm">
                Where academic theory meets real-world execution—multi-day New Delhi immersion programmes combining live market challenges, strategic mind games, and structured behavioural observation.
              </p>
            </div>

            <span className="rounded-full border border-[rgba(23,24,21,0.12)] bg-[#FFF8F5] px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold text-[#29253B]">
              New Delhi • 2–7 Days
            </span>
          </div>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {FRAMEWORK_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/80 p-4"
              >
                <span className="font-mono-tech text-[11px] font-bold text-[#9075E8]">
                  {pillar.num}
                </span>
                <h3 className="mt-1 font-display text-sm font-bold text-[#29253B]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#777386]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-[rgba(23,24,21,0.08)] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777386]">
                12 Core Competencies & Technical Capabilities
              </p>
              <span className="text-[11px] text-[#777386]">
                Calibrated for Management, Engineering, Law & Liberal Arts
              </span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_COMPETENCIES.map((comp) => (
                <div
                  key={comp}
                  className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/85 px-3 py-2 text-xs font-medium text-[#29253B]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#58B8A2]" />
                  <span className="truncate">{comp}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 02 — High-Accountability Stages & Individual Tracking */}
      <ScrollReveal>
        <section className="surface-card rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5D8FF]/70 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#29253B]">
                <Mic2 className="h-3 w-3 text-[#6D4AFF]" />
                02 — Executive Stage & Soft-Skill Arenas
              </span>
              <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#171815]">
                High-Accountability Stages
              </h2>
              <p className="mt-1 text-xs text-[#777386]">
                Expert-led sessions on personality development, youth empowerment, soft skills, and persuasive executive communication.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            {HIGH_ACCOUNTABILITY_STAGES.map((stage) => (
              <div
                key={stage.title}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/80 p-4"
              >
                <h3 className="font-display text-sm font-bold text-[#29253B]">
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#777386]">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Individual Tracking & InteractUp Credits */}
          <div className="mt-5 rounded-2xl border border-[#171815]/12 bg-gradient-to-br from-[#F5F0FF] via-[#FAF8F4] to-[#E9F9F1] p-5">
            <div className="grid gap-5 lg:grid-cols-[1.05fr_1.2fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6D4AFF]">
                  <Award className="h-3.5 w-3.5" />
                  Assessment System
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#29253B]">
                  Individual Tracking & InteractUp Credits
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#55545D]">
                  Participants are observed across structured discussions, pitches, and crisis rounds. Performance earns InteractUp Credits—giving faculty clear insight into leadership, adaptability, and stage poise.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {INTERACTUP_CREDITS_METRICS.map((metric) => (
                  <div
                    key={metric}
                    className="rounded-xl border border-[rgba(23,24,21,0.10)] bg-white/90 px-3 py-2.5 text-[11px] font-semibold leading-snug text-[#29253B]"
                  >
                    {metric}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 03 — Flagship Field Simulation & Curated Mind Games */}
      <ScrollReveal>
        <section className="surface-card rounded-[28px] p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C4F1DC]/75 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#171815]">
                <Briefcase className="h-3 w-3 text-[#226B59]" />
                03 — Flagship Field Simulation
              </span>
              <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#171815]">
                The Real Delhi Market Challenge
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#777386] sm:text-sm">
                Teams receive a starting seed amount and are challenged to multiply its value through real-world tasks in a live market environment—applying unit economics, customer discovery, technical problem-solving, and live negotiation.
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {MARKET_CHALLENGE_PILLARS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[#FFF8F5]/80 px-3 py-2 text-xs font-medium text-[#29253B]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#58B8A2]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#171815]/10 bg-gradient-to-br from-[#F8DCC7] via-[#FAF8F4] to-[#E5D8FF] p-5">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#171815]/65">
                On-Ground Cohort Sprint
              </span>
              <p className="mt-2 font-display text-lg font-bold text-[#171815]">
                Seed Capital → Customer Discovery → Live Pitch
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#171815]/75">
                Students step outside lecture halls into real Delhi commercial hubs, returning with verified customer insights and P&L debriefs.
              </p>
            </div>
          </div>

          {/* Interactive 10 Curated Mind Games */}
          <div className="mt-7 border-t border-[rgba(23,24,21,0.08)] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9075E8]">
                  Strategic & Technical Competitions
                </p>
                <h3 className="mt-0.5 font-display text-xl font-bold text-[#29253B]">
                  Curated Mind Games & Applied Arenas
                </h3>
              </div>

              <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5] p-1">
                {(['All', ...MIND_GAME_CATEGORIES] as const).map((cat) => {
                  const active = gameCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        playSound('tabSwitch');
                        setGameCategory(cat);
                      }}
                      className={`rounded-xl px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        active
                          ? 'bg-gradient-to-r from-[#6D4AFF] to-[#A855F7] text-white'
                          : 'text-[#777386] hover:text-[#29253B]'
                      }`}
                    >
                      {cat === 'All' ? `All (${MIND_GAMES.length})` : cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.15fr]">
              <div className="space-y-1.5">
                {filteredGames.map((game) => {
                  const isSelected = activeGame.num === game.num;
                  return (
                    <button
                      key={game.num}
                      type="button"
                      onClick={() => {
                        playSound('tabSwitch');
                        setSelectedGameNum(game.num);
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                        isSelected
                          ? 'border-[#6D4AFF] bg-[#F5F0FF] font-semibold text-[#29253B] shadow-xs'
                          : 'border-[var(--border-subtle)] bg-white/85 text-[#777386] hover:border-[#9075E8]/40 hover:text-[#29253B]'
                      }`}
                    >
                      <span className="truncate">
                        {game.num}. {game.title}
                      </span>
                      <span className="shrink-0 font-mono-tech text-[10px] opacity-75">
                        {game.focus}
                      </span>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={activeGame.num}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between rounded-2xl border border-[rgba(23,24,21,0.10)] bg-[#FFF8F5]/90 p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E5D8FF] px-3 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#29253B]">
                      {activeGame.focus}
                    </span>
                    <span className="rounded-full border border-[rgba(23,24,21,0.12)] bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#777386]">
                      {activeGame.audience}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-2xl font-bold text-[#171815]">
                    {activeGame.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#55545D] sm:text-sm">
                    {activeGame.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[rgba(23,24,21,0.08)] pt-3 text-[11px] text-[#777386]">
                  {activeGame.note}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 04 — City & Cultural Exposure */}
      <ScrollReveal>
        <section className="surface-card rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE29D]/75 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.1em] text-[#171815]">
                <Landmark className="h-3 w-3 text-[#29253B]" />
                04 — City & Cultural Exposure
              </span>
              <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#171815]">
                Delhi Sightseeing & Iconic Landmarks
              </h2>
              <p className="mt-1 text-xs text-[#777386]">
                Curated heritage, governance, and commercial landmarks across New Delhi—tailored to your cohort’s academic focus and total immersion days.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                playSound('tabSwitch');
                setShowAllLandmarks((p) => !p);
              }}
              className="rounded-full border border-[rgba(23,24,21,0.14)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#29253B] transition-colors hover:border-[#6D4AFF]/50 hover:text-[#6D4AFF]"
            >
              {showAllLandmarks ? 'Show Fewer' : `See All Landmarks (${DELHI_LANDMARKS.length})`}
            </button>
          </div>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            {visibleLandmarks.map((spot) => (
              <div
                key={spot.title}
                className={`rounded-2xl border p-4 ${LANDMARK_CARD_BG[spot.accent]}`}
              >
                <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#171815]/70">
                  <Compass className="h-3 w-3" />
                  {spot.tag}
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#171815]">
                  {spot.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#171815]/75">
                  {spot.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 05 — Cohort Budget Estimator, Coverage & Outcomes */}
      <ScrollReveal>
        <section className="surface-card rounded-[28px] p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.15fr]">
            {/* Interactive Cohort Budget Estimator */}
            <div className="flex flex-col justify-between rounded-2xl border border-[rgba(23,24,21,0.12)] bg-gradient-to-br from-[#F5F0FF] via-[#FAF8F4] to-[#F8DCC7]/60 p-5">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6D4AFF]">
                  <Calculator className="h-3.5 w-3.5" />
                  05 — Institutional Investment
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-[#171815]">
                  Cohort Budget Estimator
                </h2>
                <p className="mt-1 text-xs text-[#55545D]">
                  All-inclusive programmes starting from <strong>₹3,000 per student per day</strong>.
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#29253B]">
                      <span>Cohort Size</span>
                      <span className="font-mono-tech text-[#6D4AFF]">
                        {cohortSize} students
                      </span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={150}
                      step={5}
                      value={cohortSize}
                      onChange={(e) => setCohortSize(Number(e.target.value))}
                      aria-label="Cohort Size"
                      className="mt-1.5 w-full accent-[#6D4AFF]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#29253B]">
                      <span>Immersion Duration (Extendable)</span>
                      <span className="font-mono-tech text-[#6D4AFF]">
                        {durationDays} days
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={7}
                      step={1}
                      value={durationDays}
                      onChange={(e) => setDurationDays(Number(e.target.value))}
                      aria-label="Immersion Duration"
                      className="mt-1.5 w-full accent-[#6D4AFF]"
                    />
                    <div className="mt-0.5 flex justify-between font-mono-tech text-[10px] text-[#777386]">
                      <span>2 Days</span>
                      <span>4 Days</span>
                      <span>7 Days</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-2 rounded-2xl border border-[rgba(23,24,21,0.10)] bg-white/90 p-4">
                  <div className="flex items-center justify-between text-xs text-[#777386]">
                    <span>Starting rate per student</span>
                    <span className="font-mono-tech font-semibold text-[#171815]">
                      {formatINR(ratePerStudent)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[rgba(23,24,21,0.08)] pt-2">
                    <span className="text-xs font-semibold text-[#29253B]">
                      Estimated Cohort Total (Starting)
                    </span>
                    <span className="font-display text-xl font-extrabold text-[#6D4AFF]">
                      {formatINR(totalCohortEstimate)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSound('actionSuccess');
                  setProposalRequested(true);
                  window.setTimeout(() => setProposalRequested(false), 2400);
                }}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#171815] px-4 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#6D4AFF]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {proposalRequested
                    ? `Proposal Ready for ${cohortSize} Students (${durationDays}d)`
                    : 'Request Tailored Proposal'}
                </span>
              </button>
            </div>

            {/* Coverage & Learning Outcomes */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/80 p-5">
                <h3 className="font-display text-base font-bold text-[#29253B]">
                  All-Inclusive Programme Coverage
                </h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {PROGRAMME_COVERAGE.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-xs text-[#55545D]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6D4AFF]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#FFF8F5]/80 p-5">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-[#58B8A2]" />
                  <h3 className="font-display text-base font-bold text-[#29253B]">
                    Institutional & Student Learning Outcomes
                  </h3>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {LEARNING_OUTCOMES.map((out) => (
                    <div
                      key={out}
                      className="text-xs leading-relaxed text-[#55545D]"
                    >
                      {out}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
