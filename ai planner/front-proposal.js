import { useState } from "react";

function cn(...values) {
  return values.filter(Boolean).join(" ");
}

function createIcon(children) {
  return function Icon({ className = "" }) {
    return (
      <svg
        aria-hidden="true"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        {children}
      </svg>
    );
  };
}

const Sparkles = createIcon(
  <>
    <path d="m12 3 1.6 4.5L18 9l-4.4 1.5L12 15l-1.6-4.5L6 9l4.4-1.5Z" />
    <path d="m19 3 .6 1.8L21.5 5l-1.9.6L19 7.5l-.6-1.9L16.5 5l1.9-.2Z" />
    <path d="m5 15 .8 2.3L8 18l-2.2.7L5 21l-.8-2.3L2 18l2.2-.7Z" />
  </>,
);

const Brain = createIcon(
  <>
    <path d="M9.5 4.5a3 3 0 0 0-5 2.3A3.4 3.4 0 0 0 6 13a3.4 3.4 0 0 0 3.5 5.5" />
    <path d="M14.5 4.5a3 3 0 0 1 5 2.3A3.4 3.4 0 0 1 18 13a3.4 3.4 0 0 1-3.5 5.5" />
    <path d="M9 8.5h6" />
    <path d="M9 12h6" />
    <path d="M12 4.5V20" />
  </>,
);

const Layers3 = createIcon(
  <>
    <path d="m12 3 8 4.5-8 4.5-8-4.5Z" />
    <path d="m4 11 8 4.5 8-4.5" />
    <path d="m4 15 8 4.5 8-4.5" />
  </>,
);

const BarChart3 = createIcon(
  <>
    <path d="M4 20V10" />
    <path d="M12 20V4" />
    <path d="M20 20v-7" />
  </>,
);

const Clock3 = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
);

const Target = createIcon(
  <>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
  </>,
);

const Calendar = createIcon(
  <>
    <rect x="3" y="4" width="18" height="17" rx="2" />
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <path d="M3 10h18" />
  </>,
);

const Inbox = createIcon(
  <>
    <path d="M3 12.5 6 5h12l3 7.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    <path d="M3 13h4l2 3h6l2-3h4" />
  </>,
);

const CheckCircle2 = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12 2.2 2.3 4.8-5.1" />
  </>,
);

const RefreshCw = createIcon(
  <>
    <path d="M20 11a8 8 0 1 0 2 5" />
    <path d="M20 4v7h-7" />
  </>,
);

const Bell = createIcon(
  <>
    <path d="M6 10a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6" />
    <path d="M10 19a2 2 0 0 0 4 0" />
  </>,
);

const ArrowRight = createIcon(
  <>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </>,
);

const Briefcase = createIcon(
  <>
    <rect x="3" y="7" width="18" height="12" rx="2" />
    <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    <path d="M3 12h18" />
  </>,
);

const GraduationCap = createIcon(
  <>
    <path d="m2.5 9.5 9.5-4 9.5 4-9.5 4Z" />
    <path d="M6.5 11.5v3.5c1.4 1.1 3.4 1.7 5.5 1.7s4.1-.6 5.5-1.7v-3.5" />
    <path d="M21.5 10v6" />
  </>,
);

const Shield = createIcon(
  <>
    <path d="M12 3 5 6v5c0 4.2 2.8 8 7 10 4.2-2 7-5.8 7-10V6Z" />
    <path d="m9.5 12 1.8 1.8 3.7-3.8" />
  </>,
);

const Rocket = createIcon(
  <>
    <path d="M8 16c-1.5 0-3 .5-4 1.5L3 21l3.5-1c1-.3 1.9-.9 2.5-1.7" />
    <path d="M15 9 9 15" />
    <path d="M14 4c2.7-.5 5.4.2 7 1.8-1.2 4.8-4.5 8-9.3 9.3C10.1 13.4 9.5 10.7 10 8c.3-1.6 1-3 2-4 1-.9 2.4-1.6 4-2Z" />
    <circle cx="15.5" cy="8.5" r="1.2" />
  </>,
);

function Card({ className = "", children }) {
  return (
    <div className={cn("rounded-[28px] border border-black/5 bg-white/80 shadow-[0_24px_70px_rgba(37,34,25,0.08)]", className)}>
      {children}
    </div>
  );
}

function Badge({ className = "", children }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em]", className)}>
      {children}
    </span>
  );
}

function ProgressBar({ value, tone = "dark" }) {
  const fill = tone === "warm" ? "bg-[#d97445]" : tone === "mint" ? "bg-[#2a7b6b]" : "bg-[#152b25]";
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-black/10">
      <div className={cn("h-full rounded-full", fill)} style={{ width: `${value}%` }} />
    </div>
  );
}

const navItems = [
  { id: "product", label: "Product Lens" },
  { id: "system", label: "System Lens" },
  { id: "business", label: "Business Lens" },
];

const lensCopy = {
  product: {
    eyebrow: "Product overview",
    title: "AI-assisted execution instead of manual planning.",
    body:
      "The product is built for users who do not thrive inside rigid calendars. It reduces decision friction by deciding what to do next, why it fits right now, and how small the first step should be.",
    bullets: ["One primary task recommendation", "Two safe fallback options", "Three execution modes for different energy states"],
  },
  system: {
    eyebrow: "Adaptive loop",
    title: "A closed-loop system that gets better every day.",
    body:
      "Raw tasks become structured objects, decomposed steps, time estimates, ranked choices, and updated schedules. Feedback flows back into the model so future decisions are more accurate.",
    bullets: ["Continuous reprioritization", "Behavior-aware ranking", "Online feedback after every task"],
  },
  business: {
    eyebrow: "Commercial model",
    title: "Freemium software for an underserved productivity segment.",
    body:
      "The wedge is students, creators, and early-career professionals who dislike traditional task managers. Premium value comes from personalization, unlimited recommendations, and integrations.",
    bullets: ["Free tier for capture and basic AI help", "Premium tier for personalized planning", "Community-led go-to-market"],
  },
};

const promiseStats = [
  { label: "Primary recommendation", value: "1" },
  { label: "Alternative options", value: "2" },
  { label: "Execution modes", value: "3" },
  { label: "Adaptive loop", value: "Continuous" },
];

const painPoints = [
  "Rigid planners break the moment the day changes.",
  "Users with loose schedules hesitate because choosing the next task feels expensive.",
  "Traditional task managers organize work, but they do not actively reduce start friction.",
];

const targetGroups = [
  { title: "Students", body: "Variable schedules, deadlines, and rapidly shifting priorities.", icon: GraduationCap },
  { title: "Freelancers", body: "Multiple client streams with weak external structure.", icon: Briefcase },
  { title: "Early-career pros", body: "Context switching across meetings, admin, and focused work.", icon: Sparkles },
];

const useCases = [
  "Prioritize among many competing tasks.",
  "Use short time windows intelligently.",
  "Recover after an unproductive stretch.",
  "Ship the minimum viable output before a deadline.",
];

const featureCards = [
  {
    title: "Flexible capture",
    body: "Text, voice, and future imported channels become structured task objects with deadlines, effort, and context metadata.",
    icon: Inbox,
  },
  {
    title: "Task decomposition",
    body: "Hard projects are broken into smaller executable steps so the first action feels psychologically lighter.",
    icon: Layers3,
  },
  {
    title: "Effort estimation",
    body: "Population patterns plus user-specific history generate more realistic task durations and step-level estimates.",
    icon: Clock3,
  },
  {
    title: "Dynamic recommendation",
    body: "A ranking engine balances urgency, value, time window, energy, and execution likelihood.",
    icon: Target,
  },
  {
    title: "Adaptive scheduling",
    body: "The plan is not static. It reflows as tasks are skipped, delayed, or completed faster than expected.",
    icon: RefreshCw,
  },
  {
    title: "Behavior-aware feedback",
    body: "The system nudges without punishing, using lightweight guidance to sustain momentum and trust.",
    icon: Bell,
  },
];

const pipelineStages = [
  {
    label: "Ingest",
    title: "Task ingestion",
    copy: "Manual text, voice, calendar, email, or notes are normalized into structured tasks.",
    bullets: ["Description and deadline", "Context like device, time, or location", "Imported signal from external tools"],
    accent: "warm",
  },
  {
    label: "Parse",
    title: "Task parsing and classification",
    copy: "A language model infers task type, complexity, and dependency structure for downstream modeling.",
    bullets: ["Deep vs shallow work", "Complexity score", "Dependency hints"],
    accent: "mint",
  },
  {
    label: "Decompose",
    title: "Task decomposition",
    copy: "High-friction tasks become smaller executable steps that are easier to start and easier to estimate.",
    bullets: ["Sequential or hierarchical steps", "Reduced cognitive load", "Actionable first move"],
    accent: "dark",
  },
  {
    label: "Estimate",
    title: "Effort and time estimation",
    copy: "Hybrid prediction combines global patterns with user-specific history to estimate how long work will actually take.",
    bullets: ["Population baseline", "Personalized adjustment", "Continuous calibration from observed time"],
    accent: "warm",
  },
  {
    label: "Rank",
    title: "Task ranking and selection",
    copy: "The model chooses one primary recommendation and two alternatives based on urgency, importance, duration fit, and context.",
    bullets: ["Execution likelihood", "Energy compatibility", "Available window fit"],
    accent: "mint",
  },
  {
    label: "Learn",
    title: "Feedback and continuous learning",
    copy: "Completion times, skips, and abandonment patterns feed back into the system to improve future decisions.",
    bullets: ["Update time predictions", "Refine ranking policy", "Strengthen personalization"],
    accent: "dark",
  },
];

const trainingCards = [
  {
    title: "Task parsing and decomposition",
    body: "Supervised fine-tuning on task descriptions paired with structured breakdowns keeps outputs consistent and actionable.",
    formula: "input -> attributes + sub-tasks",
  },
  {
    title: "Time estimation",
    body: "Regression learns from task features, user history, and actual completion time to reduce schedule mismatch.",
    formula: "L_time = || t_hat - t ||^2",
  },
  {
    title: "Ranking model",
    body: "Pairwise preference learning rewards tasks that users actually complete over tasks they skip or abandon.",
    formula: "L_rank = -log sigma(s(x,y+) - s(x,y-))",
  },
  {
    title: "Online adaptation",
    body: "After deployment, observed behavior updates time estimates and ranking choices so the assistant adapts as the user changes.",
    formula: "observe -> update -> redeploy",
  },
];

const pricing = [
  {
    name: "Free",
    price: "$0",
    subtitle: "Entry point for capture and lightweight planning.",
    features: ["Basic task management", "Limited AI recommendations", "Core adaptive workflow preview"],
    tone: "light",
  },
  {
    name: "Premium",
    price: "$12/mo",
    subtitle: "Full personalization and daily execution support.",
    features: ["Unlimited AI recommendations", "Personalized behavioral modeling", "External tool integrations"],
    tone: "dark",
  },
];

const channels = [
  "Student and creator communities as first adopters.",
  "Short-form content that reframes productivity as adaptive execution, not discipline.",
  "Community-led discovery across Reddit, X, and niche productivity forums.",
];

const riskCards = [
  {
    title: "Low trust in AI decisions",
    body: "Make the recommendation explainable and always show alternatives.",
    icon: Shield,
  },
  {
    title: "Over-automation",
    body: "Allow user override so the product feels assistive, not controlling.",
    icon: Layers3,
  },
  {
    title: "User disengagement",
    body: "Personalize feedback cadence and keep the interface lightweight rather than nagging.",
    icon: Bell,
  },
];

const executionMock = [
  { label: "Draft problem statement", duration: "18 min", score: 92, reason: "High urgency + strong fit" },
  { label: "Reply to advisor email", duration: "8 min", score: 71, reason: "Fast win, lower importance" },
  { label: "Revise budget spreadsheet", duration: "42 min", score: 38, reason: "Poor fit for current time window" },
];

function TopBar({ activeLens, onChange }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#17352f] text-white shadow-[0_16px_40px_rgba(23,53,47,0.22)]">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8b5d43]">AI Adaptive Task Planning System</div>
          <div className="text-sm text-[#4f5d58]">Product proposal translated into a front-end concept</div>
        </div>
      </div>

      <div className="inline-flex rounded-full bg-white/70 p-1 shadow-[0_12px_30px_rgba(53,47,34,0.08)] ring-1 ring-black/5">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition",
              activeLens === item.id ? "bg-[#17352f] text-white" : "text-[#41514b] hover:bg-black/5",
            )}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Hero({ activeLens, onChange }) {
  const lens = lensCopy[activeLens];

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <Card className="overflow-hidden border-0 bg-[linear-gradient(135deg,#153730_0%,#226554_58%,#d87649_120%)] text-white">
        <div className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="absolute -right-20 top-0 h-52 w-52 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-10 h-28 w-28 rounded-full bg-[#f4d4a4]/30 blur-3xl" />

          <Badge className="bg-white/14 text-white">Executive summary</Badge>
          <h1
            className="mt-5 max-w-3xl text-4xl font-semibold leading-[0.95] sm:text-5xl lg:text-6xl"
            style={{ fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif' }}
          >
            A planning system for people who do not follow plans.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            This product does not ask users to design perfect schedules. It watches context, estimates effort, chooses the next best task, and keeps the day adaptive as reality changes.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-[#f5e6cb] px-5 py-3 text-sm font-semibold text-[#17352f]"
              onClick={() => onChange("product")}
            >
              Explore product
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white"
              onClick={() => onChange("system")}
            >
              View system loop
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {promiseStats.map((item) => (
              <div key={item.label} className="rounded-[24px] border border-white/10 bg-white/10 p-4">
                <div className="text-2xl font-semibold">{item.value}</div>
                <div className="mt-1 text-sm text-white/75">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card className="border-0 bg-[#fff8ee]/90 p-6 sm:p-7">
        <Badge className="bg-[#17352f]/8 text-[#17352f]">{lens.eyebrow}</Badge>
        <h2
          className="mt-4 text-3xl font-semibold leading-tight text-[#182a25]"
          style={{ fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif' }}
        >
          {lens.title}
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#53615c]">{lens.body}</p>

        <div className="mt-6 space-y-3">
          {lens.bullets.map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-[22px] border border-black/6 bg-white/70 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#2a7b6b]" />
              <span className="text-sm leading-6 text-[#22332e]">{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[28px] bg-[#17352f] p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-white/60">Live ranking mock</div>
              <div className="mt-2 text-2xl font-semibold">Recommend: Draft problem statement</div>
            </div>
            <Target className="h-8 w-8 text-[#f6c57b]" />
          </div>

          <div className="mt-5 space-y-4">
            {executionMock.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>{item.label}</span>
                  <span>{item.score}</span>
                </div>
                <ProgressBar value={item.score} tone={item.score > 80 ? "warm" : item.score > 60 ? "mint" : "dark"} />
                <div className="mt-2 flex items-center justify-between text-xs text-white/60">
                  <span>{item.reason}</span>
                  <span>{item.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

function ProblemSection() {
  return (
    <Card className="p-6 sm:p-8">
      <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">
        <div>
          <Badge className="bg-[#d97445]/10 text-[#8a4c2f]">Problem</Badge>
          <h2
            className="mt-4 text-3xl font-semibold text-[#1a2d27]"
            style={{ fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif' }}
          >
            Traditional productivity software optimizes planning, not execution.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#55645f]">
            The underserved segment in your proposal is the user who avoids rigid systems, changes direction often, and freezes when picking the next task. The opportunity is not another planner. It is a decision engine.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {painPoints.map((item, index) => (
            <div key={item} className="rounded-[24px] border border-black/6 bg-[#fffaf2] p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b5d43]">Signal 0{index + 1}</div>
              <p className="mt-3 text-sm leading-7 text-[#243630]">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function AudienceSection() {
  return (
    <Card className="p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Badge className="bg-[#17352f]/8 text-[#17352f]">Target market</Badge>
          <h2
            className="mt-4 text-3xl font-semibold text-[#1a2d27]"
            style={{ fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif' }}
          >
            Built first for users with variable structure.
          </h2>
        </div>
        <div className="max-w-xl text-sm leading-7 text-[#586560]">
          Students, creators, and early-career professionals sit at the center of the wedge because their task load is real, but their days are too dynamic for traditional planners.
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {targetGroups.map((group) => (
          <div key={group.title} className="rounded-[26px] bg-white/70 p-5 ring-1 ring-black/5">
            <group.icon className="h-7 w-7 text-[#1f6758]" />
            <div className="mt-4 text-lg font-semibold text-[#21332d]">{group.title}</div>
            <p className="mt-2 text-sm leading-7 text-[#55625d]">{group.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[0.78fr_1.22fr]">
        <div className="rounded-[28px] bg-[#17352f] p-6 text-white">
          <div className="text-xs uppercase tracking-[0.22em] text-white/55">Secondary users</div>
          <div className="mt-3 text-xl font-semibold">People with attention and structure challenges</div>
          <p className="mt-3 text-sm leading-7 text-white/75">
            The product especially resonates with users who feel failed by traditional task managers because those tools assume stable structure and self-directed prioritization.
          </p>
        </div>

        <div className="rounded-[28px] bg-[#fff7ec] p-6 ring-1 ring-black/6">
          <div className="text-xs uppercase tracking-[0.22em] text-[#8b5d43]">Use cases</div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {useCases.map((item) => (
              <div key={item} className="rounded-[20px] border border-black/6 bg-white/80 p-4 text-sm leading-7 text-[#243630]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

function FeatureGrid() {
  return (
    <Card className="p-6 sm:p-8">
      <Badge className="bg-[#2a7b6b]/10 text-[#2a7b6b]">Core features</Badge>
      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2
          className="max-w-3xl text-3xl font-semibold text-[#1a2d27]"
          style={{ fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif' }}
        >
          Each feature exists to move the user from hesitation to action.
        </h2>
        <p className="max-w-xl text-sm leading-7 text-[#56645e]">
          The interface should feel like an execution layer sitting above task storage, not another project management surface full of manual setup.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {featureCards.map((item) => (
          <div key={item.title} className="rounded-[26px] bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(248,241,230,0.82))] p-5 ring-1 ring-black/5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#17352f] text-white">
              <item.icon className="h-6 w-6" />
            </div>
            <div className="mt-5 text-lg font-semibold text-[#22342e]">{item.title}</div>
            <p className="mt-3 text-sm leading-7 text-[#596661]">{item.body}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function PipelineExplorer({ activeStage, onStageChange }) {
  const stage = pipelineStages[activeStage];
  const toneMap = {
    warm: "bg-[#d97445]",
    mint: "bg-[#2a7b6b]",
    dark: "bg-[#17352f]",
  };

  return (
    <Card className="overflow-hidden p-6 sm:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Badge className="bg-[#17352f]/8 text-[#17352f]">System pipeline</Badge>
          <h2
            className="mt-4 text-3xl font-semibold text-[#1a2d27]"
            style={{ fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif' }}
          >
            A continuous adaptive loop from messy input to better next actions.
          </h2>
        </div>
        <div className="max-w-xl text-sm leading-7 text-[#56635f]">
          The product logic is not a static task list. It is a loop: input, parse, decompose, estimate, rank, schedule, observe, learn.
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-3">
          {pipelineStages.map((item, index) => (
            <button
              key={item.label}
              type="button"
              className={cn(
                "rounded-[22px] border p-4 text-left transition",
                activeStage === index
                  ? "border-[#17352f] bg-[#17352f] text-white shadow-[0_18px_40px_rgba(23,53,47,0.18)]"
                  : "border-black/6 bg-white/70 text-[#22332d] hover:bg-black/[0.02]",
              )}
              onClick={() => onStageChange(index)}
            >
              <div className="text-xs font-semibold uppercase tracking-[0.2em] opacity-60">{item.label}</div>
              <div className="mt-2 text-lg font-semibold">{item.title}</div>
            </button>
          ))}
        </div>

        <div className="rounded-[30px] bg-[#fff7ec] p-6 ring-1 ring-black/6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-[#8b5d43]">Stage detail</div>
              <div className="mt-2 text-2xl font-semibold text-[#1d2f29]">{stage.title}</div>
            </div>
            <div className={cn("h-3 w-24 rounded-full", toneMap[stage.accent])} />
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#56635f]">{stage.copy}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {stage.bullets.map((item) => (
              <div key={item} className="rounded-[22px] border border-black/6 bg-white/80 p-4 text-sm leading-7 text-[#23342e]">
                {item}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[26px] bg-[#17352f] p-5 text-white">
            <div className="text-xs uppercase tracking-[0.22em] text-white/55">Closed loop summary</div>
            <div className="mt-4 grid gap-3 md:grid-cols-6">
              {pipelineStages.map((item, index) => (
                <div key={item.label} className="rounded-[20px] border border-white/10 bg-white/8 p-3 text-center">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/55">{index + 1}</div>
                  <div className="mt-2 text-sm font-semibold">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function TrainingSection() {
  return (
    <Card className="p-6 sm:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Badge className="bg-[#d97445]/10 text-[#8a4c2f]">Model training</Badge>
          <h2
            className="mt-4 text-3xl font-semibold text-[#1a2d27]"
            style={{ fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif' }}
          >
            The ML stack combines structure, prediction, ranking, and online adaptation.
          </h2>
        </div>
        <div className="max-w-xl text-sm leading-7 text-[#57645f]">
          Your proposal already implies a hybrid training loop: supervised task understanding, regression for time, preference learning for ranking, and continuous online feedback after launch.
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {trainingCards.map((item) => (
          <div key={item.title} className="rounded-[26px] bg-white/70 p-5 ring-1 ring-black/5">
            <div className="text-lg font-semibold text-[#21332d]">{item.title}</div>
            <p className="mt-3 text-sm leading-7 text-[#57645f]">{item.body}</p>
            <div className="mt-5 rounded-[18px] bg-[#152b25] px-4 py-3 font-mono text-sm text-[#f2e7d2]">
              {item.formula}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function BusinessSection() {
  return (
    <Card className="p-6 sm:p-8">
      <Badge className="bg-[#2a7b6b]/10 text-[#2a7b6b]">Business model</Badge>
      <h2
        className="mt-4 text-3xl font-semibold text-[#1a2d27]"
        style={{ fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif' }}
      >
        Freemium product with community-led growth.
      </h2>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {pricing.map((tier) => (
          <div
            key={tier.name}
            className={cn(
              "rounded-[28px] p-6",
              tier.tone === "dark" ? "bg-[#17352f] text-white" : "bg-[#fff7ec] text-[#19302a] ring-1 ring-black/6",
            )}
          >
            <div className="text-xs uppercase tracking-[0.22em] opacity-60">{tier.name} tier</div>
            <div className="mt-3 text-4xl font-semibold">{tier.price}</div>
            <p className={cn("mt-3 text-sm leading-7", tier.tone === "dark" ? "text-white/75" : "text-[#55645f]")}>{tier.subtitle}</p>
            <div className="mt-5 space-y-3">
              {tier.features.map((feature) => (
                <div key={feature} className={cn("rounded-[20px] border p-3 text-sm", tier.tone === "dark" ? "border-white/10 bg-white/8 text-white/88" : "border-black/6 bg-white/75 text-[#22332e]")}>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[28px] bg-white/70 p-6 ring-1 ring-black/5">
          <div className="text-xs uppercase tracking-[0.22em] text-[#8b5d43]">Go-to-market</div>
          <div className="mt-3 text-2xl font-semibold text-[#21332d]">Position around adaptive execution, not discipline.</div>
          <div className="mt-5 space-y-3">
            {channels.map((item) => (
              <div key={item} className="rounded-[20px] border border-black/6 bg-[#fffaf2] p-4 text-sm leading-7 text-[#23342e]">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] bg-[#fff7ec] p-6 ring-1 ring-black/6">
          <div className="text-xs uppercase tracking-[0.22em] text-[#8b5d43]">Long-term vision</div>
          <div className="mt-3 text-2xl font-semibold text-[#21332d]">Become the personalized execution layer for everyday work.</div>
          <div className="mt-4 space-y-4">
            {[
              "Understand user behavior patterns over time.",
              "Predict effort and completion likelihood with increasing precision.",
              "Continuously improve the quality of daily decisions.",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-[20px] bg-white/80 p-4 text-sm leading-7 text-[#23342e] ring-1 ring-black/5">
                <Rocket className="mt-1 h-5 w-5 text-[#d97445]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

function RiskSection() {
  return (
    <Card className="p-6 sm:p-8">
      <Badge className="bg-[#17352f]/8 text-[#17352f]">Risk and mitigation</Badge>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {riskCards.map((item) => (
          <div key={item.title} className="rounded-[24px] bg-[#fffaf2] p-5 ring-1 ring-black/5">
            <item.icon className="h-6 w-6 text-[#1f6758]" />
            <div className="mt-4 text-lg font-semibold text-[#21332d]">{item.title}</div>
            <p className="mt-3 text-sm leading-7 text-[#56635f]">{item.body}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function StrategySidebar({ activeLens }) {
  const lens = lensCopy[activeLens];

  return (
    <div className="space-y-6 lg:sticky lg:top-6">
      <Card className="overflow-hidden border-0 bg-[#17352f] p-6 text-white">
        <div className="text-xs uppercase tracking-[0.22em] text-white/55">Current lens</div>
        <div className="mt-3 text-2xl font-semibold">{lens.title}</div>
        <p className="mt-4 text-sm leading-7 text-white/75">{lens.body}</p>
      </Card>

      <Card className="p-6">
        <div className="text-xs uppercase tracking-[0.22em] text-[#8b5d43]">Why this project matters</div>
        <div className="mt-4 space-y-4">
          {[
            { icon: Brain, title: "Decision friction", body: "The product attacks hesitation, not just organization." },
            { icon: Calendar, title: "Adaptive schedule", body: "Plans survive real life because they reconfigure dynamically." },
            { icon: BarChart3, title: "Personalized loop", body: "Every task completed improves the next recommendation." },
          ].map((item) => (
            <div key={item.title} className="rounded-[22px] bg-[#fff8ee] p-4 ring-1 ring-black/5">
              <item.icon className="h-5 w-5 text-[#1f6758]" />
              <div className="mt-3 text-sm font-semibold text-[#21332d]">{item.title}</div>
              <div className="mt-1 text-sm leading-6 text-[#57645f]">{item.body}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <div className="text-xs uppercase tracking-[0.22em] text-[#8b5d43]">Proposal thesis</div>
        <p className="mt-4 text-sm leading-7 text-[#55645f]">
          The wedge is not “another todo app.” It is an execution system for users underserved by conventional planners because those products over-index on structure and under-index on action.
        </p>
      </Card>
    </div>
  );
}

export default function ProposalFrontEnd() {
  const [activeLens, setActiveLens] = useState("product");
  const [activeStage, setActiveStage] = useState(0);

  return (
    <div
      className="min-h-screen bg-[#f3ede2] text-[#15241f]"
      style={{ fontFamily: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif' }}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_top_left,rgba(241,193,119,0.38),transparent_38%),radial-gradient(circle_at_top_right,rgba(67,152,132,0.18),transparent_32%)]" />
        <div className="pointer-events-none absolute left-[-6rem] top-24 h-64 w-64 rounded-full bg-[#f7d9ad]/40 blur-3xl" />
        <div className="pointer-events-none absolute right-[-4rem] top-44 h-72 w-72 rounded-full bg-[#94d0bf]/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <TopBar activeLens={activeLens} onChange={setActiveLens} />

          <div className="mt-8 space-y-6">
            <Hero activeLens={activeLens} onChange={setActiveLens} />

            <div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
              <div className="space-y-6">
                <ProblemSection />
                <FeatureGrid />
                <PipelineExplorer activeStage={activeStage} onStageChange={setActiveStage} />
                <TrainingSection />
                <BusinessSection />
                <RiskSection />
              </div>

              <div className="space-y-6">
                <AudienceSection />
                <StrategySidebar activeLens={activeLens} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
