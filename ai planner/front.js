import { createContext, useContext, useMemo, useState } from "react";

function cn(...values) {
  return values.filter(Boolean).join(" ");
}

function hasBg(className = "") {
  return /\bbg-|\bfrom-|\bto-/.test(className);
}

function hasBorder(className = "") {
  return /\bborder(?:-|$)/.test(className);
}

function hasShadow(className = "") {
  return /\bshadow(?:-|$)/.test(className);
}

function hasText(className = "") {
  return /\btext-/.test(className);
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

const Calendar = createIcon(
  <>
    <rect x="3" y="4" width="18" height="17" rx="2" />
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <path d="M3 10h18" />
  </>,
);

const CheckCircle2 = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12 2.3 2.4 4.8-5.1" />
  </>,
);

const Clock3 = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
);

const Brain = createIcon(
  <>
    <path d="M9.5 4.5a3 3 0 0 0-5 2.2A3.3 3.3 0 0 0 6 13a3.4 3.4 0 0 0 3.5 5.5" />
    <path d="M14.5 4.5a3 3 0 0 1 5 2.2A3.3 3.3 0 0 1 18 13a3.4 3.4 0 0 1-3.5 5.5" />
    <path d="M9 8.5h6" />
    <path d="M9 12h6" />
    <path d="M12 4.5V20" />
  </>,
);

const Sparkles = createIcon(
  <>
    <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5Z" />
    <path d="m19 2 .6 1.9L21.5 4.5l-1.9.6L19 7l-.6-1.9-1.9-.6 1.9-.6Z" />
    <path d="m5 15 .8 2.4L8.2 18l-2.4.8L5 21l-.8-2.2L1.8 18l2.4-.6Z" />
  </>,
);

const BarChart3 = createIcon(
  <>
    <path d="M4 20V10" />
    <path d="M12 20V4" />
    <path d="M20 20v-7" />
  </>,
);

const Bell = createIcon(
  <>
    <path d="M6 10a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6" />
    <path d="M10 19a2 2 0 0 0 4 0" />
  </>,
);

const Mic = createIcon(
  <>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M6 11a6 6 0 0 0 12 0" />
    <path d="M12 17v4" />
  </>,
);

const ListTodo = createIcon(
  <>
    <path d="m4 7 1.5 1.5L8 6" />
    <path d="M11 7h9" />
    <path d="m4 12 1.5 1.5L8 11" />
    <path d="M11 12h9" />
    <path d="m4 17 1.5 1.5L8 16" />
    <path d="M11 17h9" />
  </>,
);

const RefreshCw = createIcon(
  <>
    <path d="M20 11a8 8 0 1 0 2 5" />
    <path d="M20 4v7h-7" />
  </>,
);

const ChevronRight = createIcon(<path d="m9 18 6-6-6-6" />);

const TrendingUp = createIcon(
  <>
    <path d="M4 16 10 10l4 4 6-7" />
    <path d="M20 7v5h-5" />
  </>,
);

const Zap = createIcon(<path d="M13 2 4 14h6l-1 8 9-12h-6Z" />);

const Moon = createIcon(<path d="M21 12.8A9 9 0 1 1 11.2 3 7.2 7.2 0 0 0 21 12.8Z" />);

const SunMedium = createIcon(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v3" />
    <path d="M12 19v3" />
    <path d="m4.9 4.9 2.1 2.1" />
    <path d="m17 17 2.1 2.1" />
    <path d="M2 12h3" />
    <path d="M19 12h3" />
    <path d="m4.9 19.1 2.1-2.1" />
    <path d="M17 7l2.1-2.1" />
  </>,
);

const Target = createIcon(
  <>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
  </>,
);

const Inbox = createIcon(
  <>
    <path d="M3 12.5 6 5h12l3 7.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    <path d="M3 13h4l2 3h6l2-3h4" />
  </>,
);

const Layers3 = createIcon(
  <>
    <path d="m12 3 8 4.5-8 4.5-8-4.5Z" />
    <path d="m4 11 8 4.5 8-4.5" />
    <path d="m4 15 8 4.5 8-4.5" />
  </>,
);

const ArrowRight = createIcon(
  <>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </>,
);

const motion = {
  div: ({ initial, animate, transition, ...props }) => <div {...props} />,
};

function Card({ className = "", children }) {
  return (
    <div
      className={cn(
        "rounded-3xl",
        !hasBg(className) && "bg-white",
        !hasBorder(className) && "border border-slate-200",
        !hasShadow(className) && "shadow-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}

function CardHeader({ className = "", children }) {
  return <div className={cn("p-6 pb-0", className)}>{children}</div>;
}

function CardTitle({ className = "", children }) {
  return (
    <h3 className={cn(!hasText(className) && "text-lg font-semibold text-slate-900", className)}>
      {children}
    </h3>
  );
}

function CardDescription({ className = "", children }) {
  return (
    <p className={cn("mt-2 text-sm", !hasText(className) && "text-slate-500", className)}>
      {children}
    </p>
  );
}

function CardContent({ className = "", children }) {
  return <div className={cn("p-6", className)}>{children}</div>;
}

function Button({ className = "", variant = "default", style, type = "button", ...props }) {
  const variantStyle = {
    default: {
      backgroundColor: "#0f172a",
      color: "#ffffff",
      border: "1px solid transparent",
    },
    secondary: {
      backgroundColor: "#f8fafc",
      color: "#0f172a",
      border: "1px solid transparent",
    },
    outline: {
      backgroundColor: "transparent",
      color: "inherit",
      border: "1px solid currentColor",
    },
  }[variant] || {};

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition",
        className,
      )}
      style={{ borderRadius: "1rem", ...variantStyle, ...style }}
      type={type}
      {...props}
    />
  );
}

function Badge({ className = "", children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center px-3 py-1 text-xs font-medium",
        !hasBg(className) && "bg-slate-100",
        !hasText(className) && "text-slate-700",
        className,
      )}
      style={{ borderRadius: 9999 }}
    >
      {children}
    </span>
  );
}

function Progress({ value = 0, className = "" }) {
  const normalized = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("w-full overflow-hidden rounded-full bg-slate-200", className)}>
      <div className="h-full rounded-full bg-slate-900 transition" style={{ width: `${normalized}%` }} />
    </div>
  );
}

function Input({ className = "", ...props }) {
  return (
    <input
      className={cn(
        "w-full rounded-2xl px-3 py-2 text-sm outline-none",
        !hasBg(className) && "bg-white",
        !hasBorder(className) && "border border-slate-200",
        !hasText(className) && "text-slate-900",
        className,
      )}
      {...props}
    />
  );
}

function Avatar({ className = "", children }) {
  return (
    <div
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white",
        className,
      )}
    >
      {children}
    </div>
  );
}

function AvatarFallback({ children }) {
  return <span>{children}</span>;
}

const TabsContext = createContext(null);

function Tabs({ value, onValueChange, children }) {
  return <TabsContext.Provider value={{ value, onValueChange }}>{children}</TabsContext.Provider>;
}

function TabsList({ className = "", children }) {
  return <div className={cn("bg-slate-100 p-1", className)}>{children}</div>;
}

function TabsTrigger({ value, className = "", children }) {
  const tabs = useContext(TabsContext);
  const active = tabs?.value === value;

  return (
    <button
      className={cn(
        "px-3 py-2 text-sm font-medium transition",
        active ? "bg-white text-slate-900 shadow-sm" : "text-slate-600",
        className,
      )}
      style={{ borderRadius: "1rem" }}
      type="button"
      onClick={() => tabs?.onValueChange?.(value)}
    >
      {children}
    </button>
  );
}

const defaultTopTasks = [
  {
    title: "Draft product proposal outline",
    duration: "25 min",
    mode: "Best next step",
    reason: "High impact, low start friction, fits your current energy.",
    confidence: 86,
    type: "Deep Work",
  },
  {
    title: "Reply to internship email",
    duration: "10 min",
    mode: "Quick win",
    reason: "Short task that clears a pending blocker.",
    confidence: 74,
    type: "Admin",
  },
  {
    title: "Research 3 competitor apps",
    duration: "20 min",
    mode: "Fallback",
    reason: "Useful if you do not want to write yet.",
    confidence: 68,
    type: "Research",
  },
];

const rescueTasks = [
  {
    title: "Send status update before the deadline",
    duration: "8 min",
    mode: "Rescue move",
    reason: "Communicates progress quickly and protects against missed expectations.",
    confidence: 91,
    type: "Admin",
  },
  {
    title: "Draft minimum viable proposal intro",
    duration: "10 min",
    mode: "Smallest useful step",
    reason: "Keeps momentum with the lightest meaningful version of the task.",
    confidence: 84,
    type: "Deep Work",
  },
  {
    title: "List 3 next blockers",
    duration: "6 min",
    mode: "Recovery fallback",
    reason: "Clarifies what matters next when the day is already off track.",
    confidence: 72,
    type: "Planning",
  },
];

const defaultDecomposition = [
  { step: "Define objective and audience", time: 15, status: "done" },
  { step: "List core product features", time: 20, status: "active" },
  { step: "Write problem statement", time: 15, status: "todo" },
  { step: "Draft monetization section", time: 20, status: "todo" },
  { step: "Polish structure and wording", time: 25, status: "todo" },
];

const shortDecomposition = [
  { step: "Write a rough opener", time: 5, status: "active" },
  { step: "List 3 must-have points", time: 3, status: "todo" },
  { step: "Stop after a usable draft", time: 2, status: "todo" },
];

const rescueDecomposition = [
  { step: "Send one update message", time: 4, status: "active" },
  { step: "Write the minimum viable deliverable", time: 6, status: "todo" },
  { step: "List tomorrow's continuation step", time: 3, status: "todo" },
];

const defaultInboxItems = [
  { title: "Write research summary", sub: "Needs decomposition", tag: "High value" },
  { title: "Prepare slides for demo", sub: "Time estimate pending", tag: "Medium value" },
  { title: "Schedule advisor meeting", sub: "Quick task", tag: "Low effort" },
  { title: "Revise budget spreadsheet", sub: "Likely over 40 min", tag: "High focus" },
];

const nudgeLibrary = {
  Supportive: [
    "You have 20 minutes free. Good time for a small win.",
    "This task has been delayed twice. Want a shorter version?",
    "You are more likely to finish this if you start with step 1 only.",
  ],
  Direct: [
    "Start the first step now and ignore the rest for 10 minutes.",
    "This task is at risk. Cut scope before you lose the window.",
    "Finish the blocker email first, then return to deep work.",
  ],
  Quiet: [
    "One recommended task is ready whenever you want to begin.",
    "A shorter version exists if your energy drops later.",
    "Your schedule has room for one focused block this evening.",
  ],
};

function cloneTasks(tasks) {
  return tasks.map((task) => ({ ...task }));
}

function cloneSteps(steps) {
  return steps.map((step) => ({ ...step }));
}

function cloneInbox(items) {
  return items.map((item) => ({ ...item }));
}

function createMetricsState() {
  return {
    startRate: 82,
    accuracy: 76,
    saved: 4.2,
    replans: 18,
  };
}

function summarizeTask(text) {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return "New captured task";
  return normalized.length > 54 ? `${normalized.slice(0, 51).trim()}...` : normalized;
}

function getDisplayTask(task, shortMode, rescueMode) {
  if (!task) return null;
  if (!shortMode) return task;
  return {
    ...task,
    duration: rescueMode ? "8 min" : "10 min",
    mode: rescueMode ? "Rescue starter" : "10-minute starter",
    reason: rescueMode
      ? `Minimum viable version of ${task.title.toLowerCase()} so the day keeps moving.`
      : `Condensed version of ${task.title.toLowerCase()} to lower start friction.`,
    confidence: Math.max(task.confidence - 3, 60),
  };
}

function buildTimeline(task, shortMode, rescueMode) {
  const activeTask = getDisplayTask(task || defaultTopTasks[0], shortMode, rescueMode);
  if (rescueMode) {
    return [
      { slot: "Now", task: activeTask.title, size: activeTask.duration, kind: "Rescue block" },
      { slot: "In 30 min", task: "Send advisor update", size: "8 min", kind: "Quick win" },
      { slot: "Later", task: "List tomorrow's continuation step", size: "6 min", kind: "Recovery" },
      { slot: "Tonight", task: "Stop after the minimum viable output", size: "5 min", kind: "Boundary" },
    ];
  }

  return [
    { slot: "Now", task: activeTask.title, size: activeTask.duration, kind: shortMode ? "Starter block" : "Focus block" },
    { slot: "2:30 PM", task: "Reply to internship email", size: "10 min", kind: "Quick win" },
    { slot: "7:00 PM", task: "Write problem statement", size: shortMode ? "10 min" : "15 min", kind: "Light start" },
    { slot: "8:00 PM", task: "Polish proposal", size: "25 min", kind: "Deep work" },
  ];
}

function buildSteps(shortMode, rescueMode) {
  if (rescueMode) return cloneSteps(rescueDecomposition);
  if (shortMode) return cloneSteps(shortDecomposition);
  return cloneSteps(defaultDecomposition);
}

function ActionBanner({ status, current, onDismiss, onOpenTasks }) {
  if (!status) return null;

  return (
    <Card className="rounded-3xl border-none bg-emerald-50 shadow-sm">
      <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm font-semibold text-emerald-900">{status.title}</div>
          <div className="mt-1 text-sm text-emerald-800">{status.message}</div>
        </div>
        <div className="flex gap-2">
          {current !== "Tasks" ? (
            <Button variant="secondary" className="rounded-2xl" onClick={onOpenTasks}>
              Open tasks
            </Button>
          ) : null}
          <Button variant="secondary" className="rounded-2xl" onClick={onDismiss}>
            Dismiss
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function Shell({ children, rescueMode }) {
  return (
    <div className={cn("min-h-screen text-slate-900", rescueMode ? "bg-amber-50" : "bg-slate-50")}>
      {children}
    </div>
  );
}

function Sidebar({ current, setCurrent, onSampleFlow, rescueMode }) {
  const items = [
    ["Dashboard", Layers3],
    ["Planner", Calendar],
    ["Tasks", ListTodo],
    ["Insights", BarChart3],
    ["Settings", Bell],
  ];

  return (
    <div className="hidden lg:flex lg:w-64 lg:flex-col border-r bg-white/90 backdrop-blur-sm">
      <div className="p-6 border-b">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold">FlowState</div>
            <div className="text-xs text-slate-500">Adaptive planning</div>
          </div>
        </div>
      </div>
      <div className="p-3 space-y-1">
        {items.map(([label, Icon]) => {
          const active = current === label;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setCurrent(label)}
              className={cn(
                "w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition",
                active ? "bg-slate-900 text-white shadow-sm" : "hover:bg-slate-100 text-slate-700",
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-auto p-4">
        <Card className={cn("rounded-3xl border-none shadow-sm text-white", rescueMode ? "bg-amber-700" : "bg-slate-900")}>
          <CardContent className="p-5 space-y-3">
            <div className="text-sm font-medium">Rescue Mode</div>
            <p className="text-xs text-slate-200">
              When your day goes off track, the system reduces scope and keeps only the minimum viable tasks.
            </p>
            <Button variant="secondary" className="rounded-2xl w-full" onClick={onSampleFlow}>
              {rescueMode ? "Reload rescue flow" : "Try sample flow"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Header({ draftInput, setDraftInput, onAskAI, onCapture, rescueMode }) {
  return (
    <div className="flex items-center justify-between gap-4 p-4 lg:p-6 border-b bg-white/70 backdrop-blur-sm sticky top-0 z-20">
      <div>
        <div className="text-2xl font-semibold tracking-tight">Adaptive Task Planning System</div>
        <div className="text-sm text-slate-500">
          {rescueMode
            ? "Rescue mode is active. The planner is minimizing scope and favoring quick wins."
            : "A UI/UX concept for AI-guided execution, time estimation, and replanning."}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 rounded-2xl border bg-white px-3 py-2 shadow-sm">
          <Input
            value={draftInput}
            onChange={(event) => setDraftInput(event.target.value)}
            placeholder={rescueMode ? "Describe the minimum viable outcome..." : "Add a task or paste a goal..."}
            className="border-0 shadow-none focus-visible:ring-0 w-64"
          />
          <button
            type="button"
            onClick={onCapture}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <Mic className="h-4 w-4" />
          </button>
        </div>
        <Button className="rounded-2xl gap-2" onClick={onAskAI}>
          <Sparkles className="h-4 w-4" />
          Ask AI
        </Button>
        <Avatar>
          <AvatarFallback>YP</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}

function MetricCards({ metricsState }) {
  const metrics = [
    { label: "Task start rate", value: `${metricsState.startRate}%`, icon: Zap },
    { label: "Prediction accuracy", value: `${metricsState.accuracy}%`, icon: TrendingUp },
    { label: "Time saved this week", value: `${metricsState.saved.toFixed(1)} hrs`, icon: Clock3 },
    { label: "Replans handled", value: `${metricsState.replans}`, icon: RefreshCw },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <Card key={metric.label} className="rounded-3xl border-none shadow-sm">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-500">{metric.label}</div>
              <div className="text-2xl font-semibold mt-1">{metric.value}</div>
            </div>
            <div className="h-11 w-11 rounded-2xl bg-slate-100 flex items-center justify-center">
              <metric.icon className="h-5 w-5 text-slate-700" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function RecommendationCard({
  tasks,
  selectedIndex,
  onSelect,
  shortMode,
  rescueMode,
  onStartNow,
  onToggleShortVersion,
  onReplanDay,
}) {
  const task = getDisplayTask(tasks[selectedIndex], shortMode, rescueMode);

  return (
    <Card className="rounded-[28px] border-none shadow-sm overflow-hidden bg-gradient-to-br from-slate-900 to-slate-700 text-white">
      <CardContent className="p-6 lg:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge className="bg-white/15 hover:bg-white/15 text-white rounded-full">{task.mode}</Badge>
            <h2 className="text-2xl lg:text-3xl font-semibold mt-4 leading-tight">{task.title}</h2>
            <p className="text-slate-300 mt-3 max-w-xl">{task.reason}</p>
          </div>
          <div className="hidden md:flex h-14 w-14 rounded-3xl bg-white/10 items-center justify-center">
            <Target className="h-7 w-7" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="rounded-3xl bg-white/10 p-4">
            <div className="text-xs uppercase tracking-wide text-slate-300">Estimated time</div>
            <div className="text-xl font-semibold mt-2">{task.duration}</div>
          </div>
          <div className="rounded-3xl bg-white/10 p-4">
            <div className="text-xs uppercase tracking-wide text-slate-300">Task type</div>
            <div className="text-xl font-semibold mt-2">{task.type}</div>
          </div>
          <div className="rounded-3xl bg-white/10 p-4">
            <div className="text-xs uppercase tracking-wide text-slate-300">Confidence</div>
            <div className="text-xl font-semibold mt-2">{task.confidence}%</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          <Button variant="secondary" className="rounded-2xl gap-2" onClick={() => onStartNow(task, "desktop")}>
            Start now
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="rounded-2xl border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            onClick={onToggleShortVersion}
          >
            {shortMode ? "Restore full version" : "Show 10-min version"}
          </Button>
          <Button
            variant="outline"
            className="rounded-2xl border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            onClick={() => onReplanDay("desktop")}
          >
            Replan my day
          </Button>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-3">
          {tasks.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onSelect(index)}
              className={cn(
                "rounded-2xl p-4 text-left transition",
                selectedIndex === index ? "bg-white text-slate-900" : "bg-white/10 text-white hover:bg-white/15",
              )}
            >
              <div className="text-xs opacity-70">Option {index + 1}</div>
              <div className="font-medium mt-1">{item.title}</div>
              <div className="text-xs mt-2">{index === selectedIndex && shortMode ? "10 min" : item.duration}</div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function DecompositionCard({ activeTaskTitle, steps, rescueMode }) {
  const total = useMemo(() => steps.reduce((acc, step) => acc + step.time, 0), [steps]);

  return (
    <Card className="rounded-3xl border-none shadow-sm h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Task decomposition
        </CardTitle>
        <CardDescription>
          {rescueMode
            ? "Rescue mode strips the task down to the minimum viable sequence."
            : "AI turns difficult work into smaller steps with realistic time estimates."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-2xl bg-slate-50 p-4 border">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">{activeTaskTitle}</div>
              <div className="text-sm text-slate-500 mt-1">Estimated total: {total} min</div>
            </div>
            <Badge className="rounded-full">{rescueMode ? "Low friction" : "Medium difficulty"}</Badge>
          </div>
        </div>
        <div className="space-y-3">
          {steps.map((item, idx) => (
            <div key={item.step} className="flex items-center gap-3 rounded-2xl border p-3">
              <div
                className={cn(
                  "h-8 w-8 rounded-xl flex items-center justify-center",
                  item.status === "done"
                    ? "bg-emerald-100 text-emerald-700"
                    : item.status === "active"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-slate-100 text-slate-600",
                )}
              >
                {item.status === "done" ? <CheckCircle2 className="h-4 w-4" /> : <span className="text-xs font-semibold">{idx + 1}</span>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">{item.step}</div>
                <div className="text-xs text-slate-500 mt-1">Estimated effort: {item.time} min</div>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function TimelineCard({ timelineItems, rescueMode }) {
  return (
    <Card className="rounded-3xl border-none shadow-sm h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Adaptive schedule
        </CardTitle>
        <CardDescription>
          {rescueMode
            ? "The schedule is now optimized for minimum viable completion."
            : "The day updates automatically when tasks are skipped, delayed, or completed faster than expected."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {timelineItems.map((item) => (
          <div key={item.slot + item.task} className="flex items-center gap-3 rounded-2xl p-3 border">
            <div className="w-16 text-xs font-medium text-slate-500">{item.slot}</div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm">{item.task}</div>
              <div className="text-xs text-slate-500 mt-1">{item.kind}</div>
            </div>
            <Badge className="rounded-full">{item.size}</Badge>
          </div>
        ))}
        <div className={cn("rounded-2xl p-4 flex items-center justify-between text-white", rescueMode ? "bg-amber-700" : "bg-slate-900")}>
          <div>
            <div className="text-sm font-medium">{rescueMode ? "Scope reduced" : "Detected low energy"}</div>
            <div className="text-xs text-slate-200 mt-1">
              {rescueMode
                ? "Planner is protecting the most important outcomes and deferring the rest."
                : "Planner switched your evening from deep work to light-start tasks."}
            </div>
          </div>
          <Moon className="h-5 w-5" />
        </div>
      </CardContent>
    </Card>
  );
}

function InsightsPanel({ currentTask, settings, metricsState }) {
  const nudges = nudgeLibrary[settings.nudgeStyle];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <Card className="rounded-3xl border-none shadow-sm xl:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Personalized insights
          </CardTitle>
          <CardDescription>The model learns when you start work fastest and what types of tasks stall you.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span>Task start rate</span>
              <span>{metricsState.startRate}%</span>
            </div>
            <Progress value={metricsState.startRate} className="h-2" />
          </div>
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span>Prediction accuracy</span>
              <span>{metricsState.accuracy}%</span>
            </div>
            <Progress value={metricsState.accuracy} className="h-2" />
          </div>
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span>Recommendation confidence</span>
              <span>{currentTask.confidence}%</span>
            </div>
            <Progress value={currentTask.confidence} className="h-2" />
          </div>
          <div className="rounded-2xl bg-slate-50 border p-4 text-sm text-slate-600">
            Recommendation: {currentTask.reason}
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border-none shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Soft nudges
          </CardTitle>
          <CardDescription>Current style: {settings.nudgeStyle}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {nudges.map((note) => (
            <div key={note} className="rounded-2xl border p-3 text-sm text-slate-600">
              {note}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function MobilePreview({ currentTask, shortMode, onStart, onReplan }) {
  const mobileTask = getDisplayTask(currentTask, shortMode, false);

  return (
    <Card className="rounded-[32px] border-none shadow-sm overflow-hidden bg-slate-900 text-white">
      <CardHeader>
        <CardTitle className="text-white">Mobile experience</CardTitle>
        <CardDescription className="text-slate-300">Quick interaction model for low-friction daily use.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mx-auto max-w-[280px] rounded-[32px] bg-white text-slate-900 p-4 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold">Now</div>
            <SunMedium className="h-4 w-4 text-amber-500" />
          </div>
          <div className="rounded-3xl bg-slate-900 text-white p-4">
            <div className="text-xs text-slate-300">{mobileTask.mode}</div>
            <div className="font-semibold mt-2">{mobileTask.title}</div>
            <div className="text-xs text-slate-300 mt-1">{mobileTask.duration} · low friction</div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            <Button className="rounded-2xl" onClick={() => onStart(mobileTask, "mobile")}>
              Start
            </Button>
            <Button variant="outline" className="rounded-2xl" onClick={() => onReplan("mobile")}>
              Replan
            </Button>
          </div>
          <div className="mt-4 space-y-2">
            {[
              ["Inbox cleanup", "8 min"],
              ["Competitor scan", "20 min"],
              ["Email reply", "10 min"],
            ].map(([label, eta]) => (
              <div key={label} className="flex items-center justify-between rounded-2xl border p-3 text-sm">
                <span>{label}</span>
                <span className="text-slate-500">{eta}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DashboardView(props) {
  return (
    <div className="space-y-6">
      <MetricCards metricsState={props.metricsState} />
      <RecommendationCard
        tasks={props.tasks}
        selectedIndex={props.selectedIndex}
        onSelect={props.onSelectTask}
        shortMode={props.shortMode}
        rescueMode={props.rescueMode}
        onStartNow={props.onStartTask}
        onToggleShortVersion={props.onToggleShortVersion}
        onReplanDay={props.onReplanDay}
      />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <TimelineCard timelineItems={props.timelineItems} rescueMode={props.rescueMode} />
        <MobilePreview currentTask={props.currentTask} shortMode={props.shortMode} onStart={props.onStartTask} onReplan={props.onReplanDay} />
      </div>
      <InsightsPanel currentTask={props.currentTask} settings={props.settings} metricsState={props.metricsState} />
    </div>
  );
}

function PlannerView(props) {
  return (
    <div className="space-y-6">
      <RecommendationCard
        tasks={props.tasks}
        selectedIndex={props.selectedIndex}
        onSelect={props.onSelectTask}
        shortMode={props.shortMode}
        rescueMode={props.rescueMode}
        onStartNow={props.onStartTask}
        onToggleShortVersion={props.onToggleShortVersion}
        onReplanDay={props.onReplanDay}
      />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <DecompositionCard activeTaskTitle={props.currentTask.title} steps={props.steps} rescueMode={props.rescueMode} />
        <TimelineCard timelineItems={props.timelineItems} rescueMode={props.rescueMode} />
      </div>
      <MobilePreview currentTask={props.currentTask} shortMode={props.shortMode} onStart={props.onStartTask} onReplan={props.onReplanDay} />
    </div>
  );
}

function TasksView({ inboxItems, draftInput, setDraftInput, onCapture, onAskAI }) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <Card className="rounded-3xl border-none shadow-sm xl:col-span-2">
        <CardHeader>
          <CardTitle>Task inbox</CardTitle>
          <CardDescription>Capture raw tasks first. AI will classify, estimate, and structure them later.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {inboxItems.map((item) => (
            <div key={item.title} className="rounded-2xl border p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-medium">{item.title}</div>
                <div className="text-sm text-slate-500 mt-1">{item.sub}</div>
              </div>
              <Badge className="rounded-full">{item.tag}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-none shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Inbox className="h-5 w-5" />
            Add task
          </CardTitle>
          <CardDescription>Capture a messy thought, then turn it into a structured task.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input
            value={draftInput}
            onChange={(event) => setDraftInput(event.target.value)}
            placeholder="Type a task, goal, or messy thought..."
            className="rounded-2xl"
          />
          <Button className="rounded-2xl w-full gap-2" onClick={onCapture}>
            <Mic className="h-4 w-4" />
            {draftInput.trim() ? "Capture this input" : "Voice capture"}
          </Button>
          <Button variant="secondary" className="rounded-2xl w-full gap-2" onClick={onAskAI}>
            <Sparkles className="h-4 w-4" />
            Turn into recommendation
          </Button>
          <div className="rounded-2xl bg-slate-50 p-4 border text-sm text-slate-600">
            Example: “I need to finish my proposal and email my professor this evening.”
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function InsightsView({ currentTask, settings, rescueMode, metricsState }) {
  return (
    <div className="space-y-4">
      <InsightsPanel currentTask={currentTask} settings={settings} metricsState={metricsState} />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card className="rounded-3xl border-none shadow-sm">
          <CardHeader>
            <CardTitle>Why this recommendation?</CardTitle>
            <CardDescription>Explainability builds trust in planning decisions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl border p-4">
              This task was chosen because it fits your available window, carries the right urgency, and matches your current mode: {settings.executionMode}.
            </div>
            <div className="rounded-2xl border p-4">
              {rescueMode
                ? "The planner excluded larger tasks because rescue mode is prioritizing minimum completion and lower start friction."
                : "The planner excluded heavier work because similar tasks usually overrun your estimate when the time window is short."}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border-none shadow-sm">
          <CardHeader>
            <CardTitle>Design principles</CardTitle>
            <CardDescription>UX rules derived from the product concept.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl border p-4">Show one strong recommendation first.</div>
            <div className="rounded-2xl border p-4">Always include fallback options to preserve control.</div>
            <div className="rounded-2xl border p-4">Prefer short explanations over dense dashboards.</div>
            <div className="rounded-2xl border p-4">Treat replanning as a normal action, not a failure state.</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SettingsView({ settings, onSetExecutionMode, onSetNudgeStyle, onSampleFlow, onResetWorkspace }) {
  const executionModes = ["Adaptive", "Focus", "Rescue"];
  const nudgeStyles = ["Supportive", "Direct", "Quiet"];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <Card className="rounded-3xl border-none shadow-sm xl:col-span-2">
        <CardHeader>
          <CardTitle>Planner settings</CardTitle>
          <CardDescription>Control how the assistant chooses tasks and how aggressively it nudges.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="text-sm font-medium text-slate-900">Execution mode</div>
            <div className="mt-3 flex flex-wrap gap-3">
              {executionModes.map((mode) => (
                <Button
                  key={mode}
                  variant={settings.executionMode === mode ? "default" : "secondary"}
                  className="rounded-2xl"
                  onClick={() => onSetExecutionMode(mode)}
                >
                  {mode}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-medium text-slate-900">Nudge style</div>
            <div className="mt-3 flex flex-wrap gap-3">
              {nudgeStyles.map((style) => (
                <Button
                  key={style}
                  variant={settings.nudgeStyle === style ? "default" : "secondary"}
                  className="rounded-2xl"
                  onClick={() => onSetNudgeStyle(style)}
                >
                  {style}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button className="rounded-2xl gap-2" onClick={onSampleFlow}>
              <RefreshCw className="h-4 w-4" />
              Load rescue sample
            </Button>
            <Button variant="secondary" className="rounded-2xl" onClick={onResetWorkspace}>
              Reset workspace
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border-none shadow-sm">
        <CardHeader>
          <CardTitle>Current configuration</CardTitle>
          <CardDescription>These settings drive the planner behavior you see elsewhere in the UI.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-2xl border p-4">
            <div className="text-xs uppercase tracking-wide text-slate-500">Execution mode</div>
            <div className="mt-2 font-medium text-slate-900">{settings.executionMode}</div>
          </div>
          <div className="rounded-2xl border p-4">
            <div className="text-xs uppercase tracking-wide text-slate-500">Nudge style</div>
            <div className="mt-2 font-medium text-slate-900">{settings.nudgeStyle}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 border p-4 text-sm text-slate-600">
            Rescue mode aggressively shortens the plan. Focus mode preserves longer uninterrupted blocks. Adaptive mode balances the whole system automatically.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdaptiveTaskPlannerUI() {
  const [current, setCurrent] = useState("Dashboard");
  const [tasks, setTasks] = useState(() => cloneTasks(defaultTopTasks));
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [shortMode, setShortMode] = useState(false);
  const [rescueMode, setRescueMode] = useState(false);
  const [steps, setSteps] = useState(() => buildSteps(false, false));
  const [timelineItems, setTimelineItems] = useState(() => buildTimeline(defaultTopTasks[0], false, false));
  const [inboxItems, setInboxItems] = useState(() => cloneInbox(defaultInboxItems));
  const [draftInput, setDraftInput] = useState("");
  const [status, setStatus] = useState(null);
  const [metricsState, setMetricsState] = useState(() => createMetricsState());
  const [settings, setSettings] = useState({
    executionMode: "Adaptive",
    nudgeStyle: "Supportive",
  });

  const currentTask = getDisplayTask(tasks[selectedIndex] || tasks[0], shortMode, rescueMode);

  function postStatus(title, message) {
    setStatus({ title, message });
  }

  function handleSelectTask(index) {
    setSelectedIndex(index);
    setShortMode(false);
    setSteps(buildSteps(false, rescueMode));
    setTimelineItems(buildTimeline(tasks[index], false, rescueMode));
    postStatus("Recommendation updated", `${tasks[index].title} is now the primary recommendation.`);
  }

  function handleToggleShortVersion() {
    const next = !shortMode;
    setShortMode(next);
    setSteps(buildSteps(next, rescueMode));
    setTimelineItems(buildTimeline(tasks[selectedIndex], next, rescueMode));
    postStatus(
      next ? "10-minute version ready" : "Full task restored",
      next
        ? `A smaller starter block is ready for ${tasks[selectedIndex].title.toLowerCase()}.`
        : `The full version of ${tasks[selectedIndex].title.toLowerCase()} is back in focus.`,
    );
  }

  function handleStartTask(task, source) {
    setCurrent("Tasks");
    setInboxItems((previous) => {
      const existing = previous.some((item) => item.title === task.title);
      if (existing) {
        return previous.map((item) =>
          item.title === task.title ? { ...item, sub: "Currently in progress", tag: "In progress" } : item,
        );
      }
      return [{ title: task.title, sub: "Currently in progress", tag: "In progress" }, ...previous];
    });
    setSteps((previous) =>
      previous.map((step, index) => ({
        ...step,
        status: index === 0 ? "done" : index === 1 ? "active" : "todo",
      })),
    );
    setTimelineItems(buildTimeline(task, shortMode, rescueMode));
    setMetricsState((previous) => ({
      ...previous,
      startRate: Math.min(previous.startRate + 1, 99),
    }));
    postStatus(
      "Task started",
      `${task.title} moved into your active queue${source === "mobile" ? " from the mobile flow" : ""}.`,
    );
  }

  function handleReplanDay(source) {
    setTimelineItems(buildTimeline(tasks[selectedIndex], shortMode, rescueMode));
    setMetricsState((previous) => ({
      ...previous,
      replans: previous.replans + 1,
      saved: Number((previous.saved + 0.3).toFixed(1)),
    }));
    setCurrent(source === "mobile" ? "Planner" : "Dashboard");
    postStatus("Day replanned", "The planner rebuilt your schedule around the current recommendation and available time.");
  }

  function handleSampleFlow() {
    const sampleTasks = cloneTasks(rescueTasks);
    setTasks(sampleTasks);
    setSelectedIndex(0);
    setShortMode(true);
    setRescueMode(true);
    setSteps(buildSteps(true, true));
    setTimelineItems(buildTimeline(sampleTasks[0], true, true));
    setSettings((previous) => ({ ...previous, executionMode: "Rescue" }));
    setMetricsState((previous) => ({
      ...previous,
      replans: previous.replans + 1,
      saved: Number((previous.saved + 0.6).toFixed(1)),
    }));
    setCurrent("Dashboard");
    postStatus("Rescue mode loaded", "The planner reduced scope to the minimum viable set of tasks for the day.");
  }

  function handleAskAI() {
    const raw = draftInput.trim();
    if (!raw) {
      const example = rescueMode
        ? "Finish the minimum viable proposal draft and send one update email tonight."
        : "Finish the proposal draft and reply to the internship email tonight.";
      setDraftInput(example);
      postStatus("Prompt drafted", "A sample goal was inserted. Press Ask AI again to turn it into a recommendation.");
      return;
    }

    const title = summarizeTask(raw);
    const nextTask = {
      title,
      duration: rescueMode ? "10 min" : "18 min",
      mode: rescueMode ? "AI rescue plan" : "AI suggestion",
      reason: rescueMode
        ? "Generated for a constrained day with minimal cognitive overhead."
        : "Generated from your latest captured goal and ranked for low start friction.",
      confidence: rescueMode ? 81 : 84,
      type: rescueMode ? "Recovery" : "Deep Work",
    };

    const nextTasks = [nextTask, ...tasks.slice(0, 2)];
    setTasks(nextTasks);
    setSelectedIndex(0);
    setShortMode(false);
    setSteps(buildSteps(false, rescueMode));
    setTimelineItems(buildTimeline(nextTask, false, rescueMode));
    setInboxItems((previous) => [{ title, sub: "Added from Ask AI", tag: "New" }, ...previous]);
    setDraftInput("");
    setCurrent("Dashboard");
    postStatus("AI recommendation updated", `"${title}" is now the top recommendation and was added to the inbox.`);
  }

  function handleCapture() {
    if (draftInput.trim()) {
      const title = summarizeTask(draftInput);
      const capturedTask = {
        title,
        duration: rescueMode ? "12 min" : "15 min",
        mode: "Captured goal",
        reason: "Promoted from your latest captured thought so you can decide on it immediately.",
        confidence: 72,
        type: "Captured",
      };

      setInboxItems((previous) => [{ title, sub: "Captured from quick input", tag: "New" }, ...previous]);
      setTasks((previous) => [capturedTask, ...previous.slice(0, 2)]);
      setSelectedIndex(0);
      setShortMode(false);
      setSteps(buildSteps(false, rescueMode));
      setTimelineItems(buildTimeline(capturedTask, false, rescueMode));
      setDraftInput("");
      setCurrent("Tasks");
      postStatus("Task captured", `${title} was added to your inbox and promoted as a candidate recommendation.`);
      return;
    }

    const transcript = rescueMode
      ? "Only finish the intro and send the deadline update tonight."
      : "Write the proposal intro and send the internship reply this evening.";
    setDraftInput(transcript);
    setCurrent("Tasks");
    postStatus("Voice draft ready", `Captured sample transcript: "${transcript}"`);
  }

  function handleSetExecutionMode(mode) {
    setSettings((previous) => ({ ...previous, executionMode: mode }));

    if (mode === "Rescue") {
      handleSampleFlow();
      return;
    }

    const restoreTasks = cloneTasks(defaultTopTasks);
    setRescueMode(false);
    setTasks(restoreTasks);
    setSelectedIndex(0);
    setShortMode(false);
    setSteps(buildSteps(false, false));
    setTimelineItems(buildTimeline(restoreTasks[0], false, false));
    postStatus(
      `${mode} mode enabled`,
      mode === "Focus"
        ? "The planner is now favoring longer uninterrupted blocks."
        : "Adaptive mode is back on and balancing urgency, energy, and time window fit.",
    );
  }

  function handleSetNudgeStyle(style) {
    setSettings((previous) => ({ ...previous, nudgeStyle: style }));
    postStatus("Nudge style updated", `The assistant will now communicate in a ${style.toLowerCase()} tone.`);
  }

  function handleResetWorkspace() {
    const resetTasks = cloneTasks(defaultTopTasks);
    setTasks(resetTasks);
    setSelectedIndex(0);
    setShortMode(false);
    setRescueMode(false);
    setSteps(buildSteps(false, false));
    setTimelineItems(buildTimeline(resetTasks[0], false, false));
    setInboxItems(cloneInbox(defaultInboxItems));
    setDraftInput("");
    setMetricsState(createMetricsState());
    setSettings({
      executionMode: "Adaptive",
      nudgeStyle: "Supportive",
    });
    setCurrent("Dashboard");
    postStatus("Workspace reset", "All planner data was restored to the default demo state.");
  }

  const content = useMemo(() => {
    if (current === "Tasks") {
      return (
        <TasksView
          inboxItems={inboxItems}
          draftInput={draftInput}
          setDraftInput={setDraftInput}
          onCapture={handleCapture}
          onAskAI={handleAskAI}
        />
      );
    }

    if (current === "Insights") {
      return <InsightsView currentTask={currentTask} settings={settings} rescueMode={rescueMode} metricsState={metricsState} />;
    }

    if (current === "Settings") {
      return (
        <SettingsView
          settings={settings}
          onSetExecutionMode={handleSetExecutionMode}
          onSetNudgeStyle={handleSetNudgeStyle}
          onSampleFlow={handleSampleFlow}
          onResetWorkspace={handleResetWorkspace}
        />
      );
    }

    if (current === "Dashboard") {
      return (
        <DashboardView
          tasks={tasks}
          selectedIndex={selectedIndex}
          currentTask={currentTask}
          timelineItems={timelineItems}
          shortMode={shortMode}
          rescueMode={rescueMode}
          metricsState={metricsState}
          settings={settings}
          onSelectTask={handleSelectTask}
          onStartTask={handleStartTask}
          onToggleShortVersion={handleToggleShortVersion}
          onReplanDay={handleReplanDay}
        />
      );
    }

    return (
      <PlannerView
        tasks={tasks}
        selectedIndex={selectedIndex}
        currentTask={currentTask}
        steps={steps}
        timelineItems={timelineItems}
        shortMode={shortMode}
        rescueMode={rescueMode}
        metricsState={metricsState}
        settings={settings}
        onSelectTask={handleSelectTask}
        onStartTask={handleStartTask}
        onToggleShortVersion={handleToggleShortVersion}
        onReplanDay={handleReplanDay}
      />
    );
  }, [
    current,
    inboxItems,
    draftInput,
    currentTask,
    metricsState,
    rescueMode,
    selectedIndex,
    settings,
    shortMode,
    steps,
    tasks,
    timelineItems,
  ]);

  return (
    <Shell rescueMode={rescueMode}>
      <div className="flex min-h-screen">
        <Sidebar current={current} setCurrent={setCurrent} onSampleFlow={handleSampleFlow} rescueMode={rescueMode} />
        <div className="flex-1 min-w-0">
          <Header
            draftInput={draftInput}
            setDraftInput={setDraftInput}
            onAskAI={handleAskAI}
            onCapture={handleCapture}
            rescueMode={rescueMode}
          />
          <main className="p-4 lg:p-6">
            <motion.div key={current} className="space-y-6">
              <ActionBanner status={status} current={current} onDismiss={() => setStatus(null)} onOpenTasks={() => setCurrent("Tasks")} />
              <div className="lg:hidden">
                <Tabs value={current} onValueChange={setCurrent}>
                  <TabsList className="grid grid-cols-4 rounded-2xl w-full">
                    <TabsTrigger value="Dashboard">Dashboard</TabsTrigger>
                    <TabsTrigger value="Tasks">Tasks</TabsTrigger>
                    <TabsTrigger value="Insights">Insights</TabsTrigger>
                    <TabsTrigger value="Settings">Settings</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              {content}
            </motion.div>
          </main>
        </div>
      </div>
    </Shell>
  );
}
