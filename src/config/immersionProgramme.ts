export type MindGameCategory =
  | 'Strategy & Logic'
  | 'Technical & Market'
  | 'Leadership & Ethics';

export interface MindGameItem {
  num: string;
  title: string;
  focus: string;
  category: MindGameCategory;
  audience: string;
  description: string;
  note: string;
}

export const FRAMEWORK_PILLARS = [
  {
    num: '01',
    title: 'Applied Simulation',
    detail:
      'Real-world problem solving across live markets, stages, and collaborative team environments.',
  },
  {
    num: '02',
    title: 'Facilitated Debrief',
    detail:
      'Structured reflections after every round to sharpen decision-making, clarity, and execution.',
  },
  {
    num: '03',
    title: '360° Observation',
    detail:
      'Continuous tracking of leadership, communication, and adaptability across student cohorts.',
  },
  {
    num: '04',
    title: 'Faculty Insights',
    detail:
      'Actionable qualitative and quantitative cohort summaries for deans, IQAC, and placement cells.',
  },
];

export const CORE_COMPETENCIES = [
  'Leadership & Decision-Making',
  'Teamwork & Collaboration',
  'Critical Thinking & Logic',
  'Communication & Persuasion',
  'Creativity & Innovation',
  'Adaptability & Resilience',
  'Entrepreneurial Initiative',
  'Quantitative Reasoning',
  'Applied Technical Fluency',
  'Ethical Judgment',
  'Executive Stage Presence',
  'Crisis & Resource Management',
];

export const HIGH_ACCOUNTABILITY_STAGES = [
  {
    title: 'Personality & Leadership Workshops',
    detail:
      'Expert-led sessions on executive presence, youth empowerment, soft skills, and authentic leadership.',
  },
  {
    title: 'Ad-Mad & Brand Sprint',
    detail:
      'Transform an unexpected product brief into a persuasive, high-impact advertising campaign.',
  },
  {
    title: 'Business Pitch',
    detail:
      'Convert a raw concept into a structured, defensible pitch under live jury questioning.',
  },
  {
    title: 'The Spotlight Arena & Creative Showdown',
    detail:
      'Unscripted public speaking and rapid creative execution under timed stage pressure.',
  },
];

export const INTERACTUP_CREDITS_METRICS = [
  'Leadership & Initiative',
  'Confidence & Expression',
  'Analytical Thinking',
  'Emotional Intelligence',
  'Negotiation & Pitch',
  'Team Accountability',
  'Crisis Composure',
  'Peer Standings & Credits',
];

export const MARKET_CHALLENGE_PILLARS = [
  'Entrepreneurial Opportunity Spotting',
  'Quantitative Pricing & Margins',
  'Live Stakeholder Negotiation',
  'Resource & Capital Optimisation',
  'Customer & Market Discovery',
  'Digital & Pitch Analytics',
];

export const MIND_GAME_CATEGORIES: readonly MindGameCategory[] = [
  'Strategy & Logic',
  'Technical & Market',
  'Leadership & Ethics',
] as const;

export const MIND_GAMES: MindGameItem[] = [
  {
    num: '01',
    title: 'The Sealed Brief',
    focus: 'Information-Driven Strategy',
    category: 'Strategy & Logic',
    audience: 'For Management & Engineering',
    description:
      'Teams decode incomplete market briefs under strict time pressure to formulate a coherent execution plan.',
    note: 'Calibrated to your department’s academic goals before the cohort arrives.',
  },
  {
    num: '02',
    title: 'Blind Commander',
    focus: 'Communication & Coordination',
    category: 'Leadership & Ethics',
    audience: 'For Management & Engineering',
    description:
      'Tests clarity, trust, and precision when operational instructions must flow without direct visual contact.',
    note: 'Many more custom formats calibrated to your department’s academic goals before the cohort arrives.',
  },
  {
    num: '03',
    title: 'Survival Simulation',
    focus: 'Resource Management',
    category: 'Strategy & Logic',
    audience: 'All Streams',
    description:
      'High-stakes prioritization where squads allocate scarce supplies, roles, and time across shifting constraints.',
    note: 'Reveals natural team leaders and calm decision-makers under pressure.',
  },
  {
    num: '04',
    title: 'Build Under Pressure',
    focus: 'Creative & Technical Execution',
    category: 'Technical & Market',
    audience: 'For Engineering & Design',
    description:
      'Rapid physical and digital prototyping sprints testing ingenuity with constrained materials and strict deadlines.',
    note: 'Includes live facilitator scoring on feasibility and craft.',
  },
  {
    num: '05',
    title: 'The Great Negotiator',
    focus: 'Strategic Decision-Making',
    category: 'Leadership & Ethics',
    audience: 'For Commerce & Management',
    description:
      'Multi-party deal-making rounds balancing competing incentives, alliances, and win-win outcomes.',
    note: 'Followed by a structured debrief on persuasion and active listening.',
  },
  {
    num: '06',
    title: 'The Final Code',
    focus: 'Observation & Logic',
    category: 'Strategy & Logic',
    audience: 'All Streams',
    description:
      'Pattern recognition, deductive reasoning, and collaborative puzzle-solving against a ticking cohort clock.',
    note: 'Rewards lateral thinking and cross-team information sharing.',
  },
  {
    num: '07',
    title: 'The Market Pulse',
    focus: 'Quantitative & Pricing',
    category: 'Technical & Market',
    audience: 'For Management & Economics',
    description:
      'Dynamic supply-and-demand simulation where teams adjust pricing, margins, and inventory in real time.',
    note: 'Connects classroom economics directly to live customer behavior.',
  },
  {
    num: '08',
    title: 'BigTech Tech Sprint',
    focus: 'Applied Technical Fluency',
    category: 'Technical & Market',
    audience: 'For Engineering & Product',
    description:
      'Translate an ambiguous product problem into system architecture, user flow, and a crisp 3-minute demo.',
    note: 'Evaluated on clarity of trade-offs and user empathy.',
  },
  {
    num: '09',
    title: 'Crisis Room Simulation',
    focus: 'Crisis Leadership',
    category: 'Leadership & Ethics',
    audience: 'All Streams',
    description:
      'Simulated PR, operational, and stakeholder emergencies requiring rapid composure and unified team response.',
    note: 'Trains students to stay grounded when variables change mid-flight.',
  },
  {
    num: '10',
    title: 'Boardroom Ethics Dilemma',
    focus: 'Ethical Judgment',
    category: 'Leadership & Ethics',
    audience: 'All Streams',
    description:
      'Debate and resolve grey-area governance dilemmas where short-term profit clashes with long-term trust.',
    note: 'Builds principled reasoning for future campus and corporate leaders.',
  },
];

export const DELHI_LANDMARKS = [
  {
    tag: 'National Landmark',
    title: 'India Gate',
    detail:
      'Iconic civic monument along Kartavya Path offering historical context and evening orientation.',
    accent: 'primary' as const,
  },
  {
    tag: 'UNESCO World Heritage',
    title: 'Qutub Minar',
    detail:
      '12th-century sandstone tower and archaeological complex showcasing India’s architectural evolution.',
    accent: 'secondary' as const,
  },
  {
    tag: 'UNESCO World Heritage',
    title: "Humayun's Tomb",
    detail:
      'Celebrated Mughal garden tomb architecture providing rich historical and design perspective.',
    accent: 'blue' as const,
  },
  {
    tag: 'Architectural Icon',
    title: 'Lotus Temple',
    detail:
      'Expressionist white marble landmark surrounded by reflecting pools and quiet landscaped grounds.',
    accent: 'primary' as const,
  },
  {
    tag: 'UNESCO World Heritage',
    title: 'Red Fort (Lal Qila)',
    detail:
      'Historic Mughal citadel and national symbol of India’s heritage (subject to itinerary timing).',
    accent: 'secondary' as const,
  },
  {
    tag: 'Evenings & Celebration',
    title: 'Live Music, Jam & Grand Finale',
    detail:
      'Live DJ night, open-stage student showcases, and post-immersion International Youth Summit pathways.',
    accent: 'blue' as const,
  },
];

export const PROGRAMME_COVERAGE = [
  'Student accommodation arrangements',
  'Meals throughout the programme',
  'Structured immersion & market challenges',
  'Expert-led workshops & facilitators',
  'Behavioural tracking & InteractUp Credits',
  'Curated mind games & technical sprints',
  'Guided Delhi sightseeing itinerary',
  'On-ground coordination & all materials',
];

export const LEARNING_OUTCOMES = [
  '01. Stronger confidence & public communication',
  '02. Practical teamwork & leadership',
  '03. Sharper analytical decision-making',
  '04. Adaptability in unfamiliar environments',
  '05. Entrepreneurial & quantitative thinking',
  '06. Clear awareness of personal strengths',
  '07. Cross-campus & metropolitan exposure',
  '08. Access to future summits & arenas',
];
