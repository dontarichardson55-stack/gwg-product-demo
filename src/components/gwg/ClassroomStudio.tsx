import { useState, type ReactNode } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Bot,
  Check,
  ChevronRight,
  ClipboardCheck,
  Download,
  FileCheck2,
  FileText,
  Gauge,
  GraduationCap,
  Hand,
  MessageSquare,
  PenLine,
  Play,
  Presentation,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Wand2,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type StudioTab = "run" | "build";
type SceneId = "briefing" | "drill" | "check" | "project";
type SceneKind = "Slide" | "Vocational drill" | "Checkpoint" | "Project";
type CastId = "teacher" | "peer" | "observer";

type Scene = {
  id: SceneId;
  kind: SceneKind;
  title: string;
  detail: string;
  minutes: string;
  icon: LucideIcon;
};

type CastMember = {
  id: CastId;
  name: string;
  role: string;
  behaviour: string;
  icon: LucideIcon;
  tint: string;
  dot: string;
  actions: string;
};

type RoomMessage = { speaker: CastId | "you"; text: string };

type ClassroomStudioProps = {
  onNotify: (message: string) => void;
  onCaptureEvidence: (label: string) => void;
  onOpenEvidence: () => void;
  onOpenFacilitated: () => void;
  onOpenProfile: () => void;
  onOpenDocuments: () => void;
};

const SCENES: Scene[] = [
  {
    id: "briefing",
    kind: "Slide",
    title: "What this session covers",
    detail: "The 24-month clock, the document pack, and the two conditions that stop acceptance.",
    minutes: "3 min",
    icon: Presentation,
  },
  {
    id: "drill",
    kind: "Vocational drill",
    title: "Accept or stop the consignment",
    detail: "Three checks, one GO/STOP judgment, and the operational consequence of getting it wrong.",
    minutes: "6 min",
    icon: Gauge,
  },
  {
    id: "check",
    kind: "Checkpoint",
    title: "Name the decision",
    detail: "A retrieval check with option-specific feedback, not a completion tick.",
    minutes: "2 min",
    icon: ClipboardCheck,
  },
  {
    id: "project",
    kind: "Project",
    title: "Handoff to the DG desk",
    detail: "A role, three milestones and one assessable deliverable for the manager review.",
    minutes: "10 min",
    icon: Target,
  },
];

const CAST: CastMember[] = [
  {
    id: "teacher",
    name: "Mira",
    role: "AI instructor",
    behaviour: "Explains, spotlights the pack, draws the decision tree.",
    icon: GraduationCap,
    tint: "border-primary/25 bg-primary/5 text-primary",
    dot: "bg-primary",
    actions: "Speech · spotlight · whiteboard",
  },
  {
    id: "peer",
    name: "Pieter",
    role: "AI peer · ocean ops",
    behaviour: "Challenges the decision with the question a real desk would ask.",
    icon: Users,
    tint: "border-emerald-300/60 bg-emerald-50 text-emerald-800",
    dot: "bg-emerald-500",
    actions: "Discussion · whiteboard",
  },
  {
    id: "observer",
    name: "Ines",
    role: "AI observer · compliance",
    behaviour: "Flags a stop condition and records the decision as evidence.",
    icon: ShieldCheck,
    tint: "border-amber-300/70 bg-amber-50 text-amber-900",
    dot: "bg-amber-500",
    actions: "Annotation · widget state",
  },
];

const QUIZ_OPTIONS = [
  {
    id: "stop",
    label: "Stop acceptance and place the consignment on hold",
    feedback:
      "Correct. No UN number and a packing-group mismatch are both stop conditions. The hold stays until the shipper corrects the declaration — the load plan does not get to absorb the error.",
    correct: true,
  },
  {
    id: "accept",
    label: "Accept it and note the discrepancy on the AWB",
    feedback:
      "That releases an undeclared dangerous good into the load plan. A note does not correct the declaration; the consignment must be held and the shipper contacted.",
    correct: false,
  },
  {
    id: "email",
    label: "Ask the shipper to email the missing details after loading",
    feedback:
      "The cut-off is the decision point, not a later email. Acceptance is blocked until the declaration is complete and the packing group matches the package.",
    correct: false,
  },
  {
    id: "ops",
    label: "Send it to operations and let the load planner decide",
    feedback:
      "The DG desk owns acceptance. Handing an unresolved stop condition to operations moves the risk downstream instead of recording the decision.",
    correct: false,
  },
];

const MILESTONES = [
  {
    title: "Map the handoff",
    deliverable: "One-page flow: shipper → DG desk → load plan",
    prompt: "Who owns the consignment at each handoff, and where can the hold be broken?",
  },
  {
    title: "Define the stop conditions",
    deliverable: "Decision card: UN number + packing group",
    prompt: "Write the two conditions a DG coordinator must not negotiate away.",
  },
  {
    title: "Rehearse the handoff",
    deliverable: "Five-minute walkthrough with the shift lead",
    prompt: "What does the coordinator say when the shipper disagrees with the hold?",
  },
];

const SOURCE_COMPETENCIES = [
  "DGR classification & UN numbers",
  "Acceptance checklist",
  "Lithium battery acceptance",
  "Shipper declaration & handoff",
];

const SESSION_PLAN = [
  { label: "Briefing", value: "Slide", detail: "Why the clock and the pack matter" },
  { label: "Practice", value: "Vocational drill", detail: "GO / STOP with consequences" },
  { label: "Check", value: "Checkpoint", detail: "Applied retrieval, not recall" },
  { label: "Create", value: "Project", detail: "A handoff the manager can review" },
];

function StudioPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border border-border/70 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]", className)}>
      {children}
    </section>
  );
}

function Eyebrow({ children, tone = "primary" }: { children: ReactNode; tone?: "primary" | "muted" }) {
  return (
    <p className={cn("font-mono text-[9px] uppercase tracking-[0.17em]", tone === "primary" ? "text-primary" : "text-muted-foreground")}>
      {children}
    </p>
  );
}

function MiniProgress({ value }: { value: number }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
      <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

function CastAvatar({ id, size = "md" }: { id: CastId; size?: "sm" | "md" }) {
  const member = CAST.find((item) => item.id === id) ?? CAST[0];
  const Icon = member.icon;
  return (
    <span className={cn("flex shrink-0 items-center justify-center rounded-full border", member.tint, size === "sm" ? "size-7" : "size-9")}>
      <Icon className={size === "sm" ? "size-3.5" : "size-4"} />
    </span>
  );
}

function speakerName(speaker: CastId | "you") {
  if (speaker === "you") return "You";
  return CAST.find((item) => item.id === speaker)?.name ?? "AI";
}

export default function ClassroomStudio({
  onNotify,
  onCaptureEvidence,
  onOpenEvidence,
  onOpenFacilitated,
  onOpenProfile,
  onOpenDocuments,
}: ClassroomStudioProps) {
  const [tab, setTab] = useState<StudioTab>("run");
  const [sceneId, setSceneId] = useState<SceneId>("briefing");
  const [completed, setCompleted] = useState<SceneId[]>([]);
  const [mode, setMode] = useState<"Socratic" | "Direct">("Socratic");
  const [spotlight, setSpotlight] = useState(false);
  const [whiteboard, setWhiteboard] = useState(false);
  const [messages, setMessages] = useState<RoomMessage[]>([
    { speaker: "teacher", text: "Read the consignment, not the customer. What in the pack changes the decision?" },
    { speaker: "peer", text: "And if the shipper disagrees with the hold?" },
  ]);
  const [activeSpeaker, setActiveSpeaker] = useState<CastId>("teacher");
  const [thinking, setThinking] = useState(false);
  const [question, setQuestion] = useState("");
  const [evidence, setEvidence] = useState<string[]>([]);

  const [unCheck, setUnCheck] = useState<"present" | "missing" | null>(null);
  const [pgCheck, setPgCheck] = useState<"match" | "mismatch" | null>(null);
  const [qtyCheck, setQtyCheck] = useState<"within" | "over" | null>(null);
  const [decision, setDecision] = useState<"GO" | "STOP" | null>(null);
  const [drillFeedback, setDrillFeedback] = useState("");
  const [drillCaptured, setDrillCaptured] = useState(false);

  const [answer, setAnswer] = useState<string | null>(null);
  const [quizCaptured, setQuizCaptured] = useState(false);
  const [projectRole, setProjectRole] = useState("DG coordinator");
  const [milestone, setMilestone] = useState(0);
  const [projectSubmitted, setProjectSubmitted] = useState(false);

  const [generated, setGenerated] = useState(false);
  const [published, setPublished] = useState(false);
  const [exports, setExports] = useState<string[]>([]);

  const checksDone = [unCheck, pgCheck, qtyCheck].filter(Boolean).length;
  const hasStopCondition = unCheck === "missing" || pgCheck === "mismatch" || qtyCheck === "over";
  const selectedAnswer = QUIZ_OPTIONS.find((option) => option.id === answer) ?? null;

  const notify = (message: string) => onNotify(message);

  const capture = (label: string) => {
    if (evidence.includes(label)) {
      notify("That decision is already in the evidence trail.");
      return;
    }
    setEvidence((current) => [...current, label]);
    onCaptureEvidence(label);
  };

  const goToScene = (id: SceneId) => {
    setSceneId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const finishScene = (id: SceneId) => {
    setCompleted((current) => (current.includes(id) ? current : [...current, id]));
    const index = SCENES.findIndex((item) => item.id === id);
    if (index >= 0 && index < SCENES.length - 1) goToScene(SCENES[index + 1].id);
  };

  const pushMessage = (speaker: CastId | "you", text: string) => {
    setMessages((current) => [...current.slice(-3), { speaker, text }]);
    if (speaker !== "you") setActiveSpeaker(speaker);
  };

  const askRoom = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    pushMessage("you", trimmed);
    setQuestion("");
    setThinking(true);
    window.setTimeout(() => {
      const lower = trimmed.toLowerCase();
      if (lower.includes("packing") || lower.includes("pg")) {
        pushMessage("peer", "A declared PG II with PG III packed is a stop. The label is not the proof; the package is.");
      } else if (lower.includes("un") || lower.includes("number")) {
        pushMessage("observer", "No UN number means no acceptance. The hold stays until the shipper corrects the declaration.");
      } else if (lower.includes("hold") || lower.includes("own") || lower.includes("manager")) {
        pushMessage("observer", "The DG desk owns the hold. Operations can move the freight only after the shipper corrects it.");
      } else if (mode === "Direct") {
        pushMessage("teacher", "Start from the evidence in the pack. If the UN number or the packing group fails, stop and record the hold.");
      } else {
        pushMessage("teacher", "Start from the evidence in the pack. Which check changes the decision, and what would you record?");
      }
      setThinking(false);
    }, 420);
  };

  const runTeachingAction = (action: "spotlight" | "whiteboard" | "discussion") => {
    if (action === "spotlight") {
      setSpotlight((current) => !current);
      notify(spotlight ? "Spotlight removed." : "Spotlight on the stop conditions.");
      return;
    }
    if (action === "whiteboard") {
      setWhiteboard((current) => !current);
      notify(whiteboard ? "Whiteboard annotation hidden." : "Whiteboard annotation opened.");
      return;
    }
    pushMessage("peer", "If the shipper declares PG II but the package is PG III, what exactly are we accepting?");
    notify("Pieter has the floor. The director queued the challenge.");
  };

  const updateCheck = (id: string, value: string) => {
    if (id === "un") setUnCheck(value as "present" | "missing");
    else if (id === "pg") setPgCheck(value as "match" | "mismatch");
    else setQtyCheck(value as "within" | "over");
    setDecision(null);
    setDrillFeedback("");
  };

  const chooseDecision = (choice: "GO" | "STOP") => {
    if (checksDone < 3) {
      notify("Complete all three checks before recording a decision.");
      return;
    }
    setDecision(choice);
    if (choice === "STOP" && hasStopCondition) {
      setDrillFeedback("Correct stop. Acceptance is blocked, the hold is recorded, and the shipper must correct the declaration before the load plan can move.");
      pushMessage("observer", "Stop recorded. Evidence attached to the DG acceptance record.");
    } else if (choice === "GO" && !hasStopCondition) {
      setDrillFeedback("Correct release. All three checks pass; record the acceptance and move the consignment to the load plan.");
      pushMessage("teacher", "The release is defensible because the checks are on the record, not because the customer pushed.");
    } else if (choice === "GO" && hasStopCondition) {
      setDrillFeedback("Unsafe release. A stop condition is present and the consignment has been moved forward. This is the failure the drill exists to catch.");
      pushMessage("observer", "Unsafe release flagged. Recheck the UN number and packing group before handoff.");
    } else {
      setDrillFeedback("Over-escalated. The checks pass, so a hold is not the right decision; record the release and keep the evidence.");
      pushMessage("peer", "We stopped a clean consignment. What did we miss in the checks?");
    }
  };

  const resetDrill = () => {
    setUnCheck(null);
    setPgCheck(null);
    setQtyCheck(null);
    setDecision(null);
    setDrillFeedback("");
    setDrillCaptured(false);
  };

  const submitAnswer = (optionId: string) => {
    setAnswer(optionId);
    const option = QUIZ_OPTIONS.find((item) => item.id === optionId);
    if (option?.correct && !quizCaptured) {
      setQuizCaptured(true);
      capture("Checkpoint · DG stop decision");
    }
  };

  const submitProject = () => {
    if (milestone < MILESTONES.length) {
      notify("Complete all three milestones before submitting the project.");
      return;
    }
    setProjectSubmitted(true);
    capture("Project · DG handoff");
  };

  const downloadFile = (name: string, content: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = name;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const generateClassroom = () => {
    setGenerated(true);
    setPublished(false);
    notify("Classroom generated: one briefing, one vocational drill, one checkpoint and one project.");
  };

  const exportOutline = () => {
    downloadFile(
      "fracht-dg-classroom-outline.json",
      JSON.stringify(
        {
          source: "DEMO-AIR-DG-014",
          title: "DG acceptance — 24-month recurrent",
          scenes: SCENES,
          cast: CAST,
          generatedAt: "03 Dec 2026",
          note: "Illustrative classroom outline. No Fracht production data.",
        },
        null,
        2,
      ),
      "application/json",
    );
    setExports((current) => (current.includes("outline") ? current : [...current, "outline"]));
    notify("Classroom outline downloaded.");
  };

  const exportOffline = () => {
    const sceneRows = SCENES.map(
      (item) => `<li><strong>${item.kind}</strong><span>${item.title}</span><small>${item.minutes} · ${item.detail}</small></li>`,
    ).join("");
    const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DG acceptance — offline classroom pack</title><style>body{font-family:ui-sans-serif,system-ui,sans-serif;max-width:760px;margin:48px auto;padding:0 24px;color:#12224a;line-height:1.6}h1{font-size:28px;margin-bottom:4px}p{color:#5b6577}small{display:block;color:#6b7280}li{margin:16px 0;padding:16px;border:1px solid #d8dee9;border-radius:12px;list-style:none}strong{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#2e8bf0}span{display:block;font-weight:650;margin-top:4px}.note{margin-top:28px;padding:14px;border-radius:10px;background:#f5f7fb;font-size:13px}</style><body><p style="font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#2e8bf0">FRACHT GROUP · DEMO CLASSROOM</p><h1>DG acceptance — 24-month recurrent</h1><p>Offline pack generated from DEMO-AIR-DG-014. The full classroom runs in the online workspace.</p><ul>${sceneRows}</ul><p class="note">Illustrative demo only. Not a Fracht controlled document and not a compliance certification.</p></body></html>`;
    downloadFile("fracht-dg-classroom-offline.html", html, "text/html");
    setExports((current) => (current.includes("html") ? current : [...current, "html"]));
    notify("Offline classroom pack downloaded.");
  };

  const publish = () => {
    if (!generated) {
      notify("Generate the classroom before publishing.");
      return;
    }
    setPublished(true);
    notify("Published to the Air Freight DG cohort in the demo.");
  };

  const renderBriefing = () => (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <Eyebrow>Scene 01 · slide</Eyebrow>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight">What this session covers</h2>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-muted-foreground">
            Mira opens with the decision, not the slide deck. The learner should leave able to explain why the clock and the document pack change acceptance.
          </p>
        </div>
        <span className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-primary">3 min</span>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        {[
          { label: "The clock", title: "24 months", detail: "Recurrent training is due within 24 months; records are kept for 36." },
          { label: "The pack", title: "Five documents", detail: "AWB, DGD, packing list, lithium mark, overpack label." },
          { label: "The gate", title: "Two stops", detail: "No UN number, or a packing group that does not match the package." },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-border/60 bg-background/50 p-3">
            <Eyebrow tone="muted">{item.label}</Eyebrow>
            <p className="mt-1 font-display text-lg font-bold">{item.title}</p>
            <p className="mt-1 text-[11px] leading-4 text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </div>

      <div
        className={cn(
          "relative overflow-hidden rounded-xl border-2 p-4 transition-all",
          spotlight ? "border-primary bg-primary/5 shadow-[0_0_0_4px_rgba(46,139,240,0.10)]" : "border-gold/50 bg-gold/10",
        )}
      >
        {spotlight ? (
          <span className="absolute right-3 top-3 rounded-full bg-primary px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white">spotlight</span>
        ) : null}
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-gold/60 bg-white text-gold-ink"><AlertTriangle className="size-4" /></span>
          <div>
            <Eyebrow>Stop conditions</Eyebrow>
            <p className="mt-1 font-display text-base font-bold">If the pack fails either check, the consignment does not move.</p>
            <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
              The learner marks the stop, records the hold and hands the shipper a correction path. The drill in the next scene makes them do it.
            </p>
          </div>
        </div>
      </div>

      {whiteboard ? (
        <div className="rounded-xl border border-primary/30 bg-[#0f1c3a] p-4 text-white">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-gold">Mira · whiteboard</p>
            <button type="button" onClick={() => setWhiteboard(false)} aria-label="Close whiteboard annotation" className="text-white/60 hover:text-white"><X className="size-4" /></button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="rounded-lg border border-white/20 px-2.5 py-1.5">Declared PG II</span>
            <ArrowRight className="size-4 text-gold" />
            <span className="rounded-lg border border-gold/60 bg-gold/10 px-2.5 py-1.5 text-gold">Packed PG III</span>
            <ArrowRight className="size-4 text-gold" />
            <span className="rounded-lg border border-rose-300/50 bg-rose-400/10 px-2.5 py-1.5 text-rose-200">STOP · hold</span>
          </div>
          <p className="mt-3 text-[10px] leading-4 text-white/60">The package is the evidence. The declaration is not the proof.</p>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" onClick={() => finishScene("briefing")}>
          Start the vocational drill <ArrowRight className="size-4" />
        </Button>
        <Button type="button" variant="outline" onClick={() => { pushMessage("you", "I want to see the stop condition first."); pushMessage("observer", "Then start with the UN number and the packing group. The rest is context."); }}>
          <Hand className="size-4" /> Raise hand
        </Button>
        <Button type="button" variant="ghost" onClick={onOpenFacilitated}>
          <Presentation className="size-4" /> Facilitated session
        </Button>
      </div>
    </div>
  );

  const renderDrill = () => {
    const stop = hasStopCondition;
    const feedbackTone = decision
      ? (decision === "STOP" && stop) || (decision === "GO" && !stop)
        ? "border-emerald-300/70 bg-emerald-50 text-emerald-900"
        : "border-rose-300/70 bg-rose-50 text-rose-900"
      : "border-border/70 bg-muted/30 text-muted-foreground";
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <Eyebrow>Scene 02 · vocational drill</Eyebrow>
            <h2 className="mt-1 font-display text-xl font-bold tracking-tight">Accept or stop the consignment</h2>
            <p className="mt-1 max-w-2xl text-xs leading-5 text-muted-foreground">
              A consolidated air consignment is at the Basel DG desk. Work the checks, make the judgment and see the consequence. This is procedural practice, not a checklist.
            </p>
          </div>
          <span className="rounded-full border border-gold/50 bg-gold/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-gold-ink">GO / STOP</span>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1fr_220px]">
          <div className="rounded-xl border border-border/60 bg-background/40 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Task</p>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{checksDone} of 3 checks</span>
            </div>
            <p className="mt-1 text-sm font-semibold">Consolidated shipment · FRA → IAH · 100 kg</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["AWB", "DGD", "Packing list", "DGR 7.3"].map((tool) => (
                <span key={tool} className="rounded-md border border-border/70 bg-white px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">{tool}</span>
              ))}
            </div>
          </div>
          <div className={cn("rounded-xl border p-3", stop ? "border-rose-300/70 bg-rose-50" : "border-border/60 bg-white")}>
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Consignment state</p>
              <span className={cn("size-2 rounded-full", decision ? (stop && decision === "GO" ? "bg-rose-500" : "bg-emerald-500") : "bg-amber-400")} />
            </div>
            <p className={cn("mt-2 font-display text-base font-bold", decision ? (stop && decision === "GO" ? "text-rose-700" : "text-emerald-800") : "text-foreground")}>
              {decision ? (stop && decision === "GO" ? "Unsafe release" : stop ? "Held" : "Cleared") : "Pending checks"}
            </p>
            <p className="mt-1 text-[10px] leading-4 text-muted-foreground">
              {decision ? (stop ? "A stop condition is present." : "All three checks pass.") : "Complete the checks, then record GO or STOP."}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {[
            {
              id: "un",
              title: "Check the UN number",
              detail: "Is the UN number and proper shipping name present on the DGD?",
              value: unCheck,
              options: [["present", "Present"], ["missing", "Missing"]] as const,
            },
            {
              id: "pg",
              title: "Check the packing group",
              detail: "Does the declared packing group match the package?",
              value: pgCheck,
              options: [["match", "Match"], ["mismatch", "Mismatch"]] as const,
            },
            {
              id: "qty",
              title: "Check the net quantity",
              detail: "Is the net quantity inside the cargo limit for this configuration?",
              value: qtyCheck,
              options: [["within", "Within limit"], ["over", "Over limit"]] as const,
            },
          ].map((check) => (
            <div key={check.id} className="flex flex-col gap-2 rounded-xl border border-border/60 bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold">{check.title}</p>
                <p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{check.detail}</p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                {check.options.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => updateCheck(check.id, value)}
                    aria-pressed={check.value === value}
                    className={cn(
                      "rounded-lg border px-2.5 py-1.5 text-[10px] font-medium transition-colors",
                      check.value === value ? "border-navy bg-navy text-white" : "border-border bg-white text-muted-foreground hover:border-primary/40",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={cn("rounded-xl border p-3", feedbackTone)}>
          <div className="flex items-start gap-2">
            {decision && ((decision === "STOP" && stop) || (decision === "GO" && !stop)) ? <BadgeCheck className="mt-0.5 size-4 shrink-0" /> : <AlertTriangle className="mt-0.5 size-4 shrink-0" />}
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em]">Feedback</p>
              <p className="mt-1 text-xs leading-5">
                {drillFeedback || "No decision recorded yet. The drill is waiting for the three checks and a GO / STOP judgment."}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" onClick={() => chooseDecision("STOP")} disabled={Boolean(decision)}><X className="size-4" /> Record STOP</Button>
          <Button type="button" onClick={() => chooseDecision("GO")} disabled={Boolean(decision)}><Check className="size-4" /> Record GO</Button>
          <Button type="button" variant="outline" onClick={resetDrill}><RotateCcw className="size-4" /> Reset drill</Button>
          {decision ? (
            <Button
              type="button"
              variant="outline"
              disabled={drillCaptured}
              onClick={() => { setDrillCaptured(true); capture(`Vocational drill · ${decision}`); }}
            >
              <FileCheck2 className="size-4" /> {drillCaptured ? "Evidence captured" : "Capture as evidence"}
            </Button>
          ) : null}
          {decision ? <Button type="button" variant="ghost" onClick={() => finishScene("drill")}>Next: checkpoint <ArrowRight className="size-4" /></Button> : null}
        </div>

        <div className="rounded-xl border border-border/60 bg-muted/20 p-3 text-[10px] leading-5 text-muted-foreground">
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">Why this is not a quiz</span>
          <p className="mt-1">The learner has to inspect the state, make a judgment and see an operational consequence. The reset restores every check, not just the text on screen.</p>
        </div>
      </div>
    );
  };

  const renderCheck = () => (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <Eyebrow>Scene 03 · checkpoint</Eyebrow>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight">Name the decision</h2>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-muted-foreground">A consolidated shipment arrives with no UN number and a packing group mismatch. What must happen?</p>
        </div>
        <span className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-primary">2 min</span>
      </div>

      <div className="space-y-2">
        {QUIZ_OPTIONS.map((option) => {
          const chosen = answer === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => submitAnswer(option.id)}
              className={cn(
                "flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors",
                chosen ? option.correct ? "border-emerald-400 bg-emerald-50" : "border-rose-300 bg-rose-50" : "border-border/60 bg-white hover:border-primary/40",
              )}
            >
              <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border", chosen ? option.correct ? "border-emerald-500 bg-emerald-500 text-white" : "border-rose-400 bg-rose-400 text-white" : "border-border text-muted-foreground")}>
                {chosen ? option.correct ? <Check className="size-3" /> : <X className="size-3" /> : <span className="size-1.5 rounded-full bg-muted-foreground/40" />}
              </span>
              <span className="text-xs leading-5">{option.label}</span>
            </button>
          );
        })}
      </div>

      {selectedAnswer ? (
        <div className={cn("rounded-xl border p-3", selectedAnswer.correct ? "border-emerald-300/70 bg-emerald-50" : "border-amber-300/70 bg-amber-50")}>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">{selectedAnswer.correct ? "Correct" : "Not yet"}</p>
          <p className="mt-1 text-xs leading-5">{selectedAnswer.feedback}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {!selectedAnswer.correct ? <Button type="button" size="sm" variant="outline" onClick={() => setAnswer(null)}>Try again</Button> : null}
            {selectedAnswer.correct ? <Button type="button" size="sm" onClick={() => finishScene("check")}>Next: project <ArrowRight className="size-3.5" /></Button> : null}
          </div>
        </div>
      ) : null}

      <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/20 p-3">
        <MiniProgress value={quizCaptured ? 100 : answer && selectedAnswer?.correct ? 100 : 0} />
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{quizCaptured ? "Evidence ready" : "Awaiting correct decision"}</span>
      </div>
    </div>
  );

  const renderProject = () => (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <Eyebrow>Scene 04 · project-based learning</Eyebrow>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight">Handoff to the DG desk</h2>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-muted-foreground">
            The learner chooses a role and produces a handoff the shift lead can review. The AI cast plays the counterpart, not the answer key.
          </p>
        </div>
        <span className="rounded-full border border-gold/50 bg-gold/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-gold-ink">10 min</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-[220px_1fr]">
        <div className="rounded-xl border border-border/60 bg-background/40 p-3">
          <Eyebrow tone="muted">Choose your role</Eyebrow>
          <div className="mt-2 grid gap-1.5">
            {["DG coordinator", "Operations lead", "Compliance reviewer"].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setProjectRole(role)}
                aria-pressed={projectRole === role}
                className={cn("rounded-lg border px-2.5 py-2 text-left text-[11px] font-medium transition-colors", projectRole === role ? "border-navy bg-navy text-white" : "border-border bg-white text-muted-foreground hover:border-primary/40")}
              >
                {role}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[10px] leading-4 text-muted-foreground">
            {projectRole === "DG coordinator" && "You own acceptance and the hold."}
            {projectRole === "Operations lead" && "You own the load plan and the cut-off pressure."}
            {projectRole === "Compliance reviewer" && "You test whether the decision is defensible."}
          </p>
        </div>

        <div className="space-y-2">
          {MILESTONES.map((item, index) => {
            const done = index < milestone;
            const current = index === milestone && !projectSubmitted;
            return (
              <div key={item.title} className={cn("rounded-xl border p-3", done ? "border-emerald-300/60 bg-emerald-50/60" : current ? "border-primary/30 bg-primary/5" : "border-border/60 bg-white")}>
                <div className="flex items-start gap-2">
                  <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border font-mono text-[9px]", done ? "border-emerald-500 bg-emerald-500 text-white" : current ? "border-primary text-primary" : "border-border text-muted-foreground")}>
                    {done ? <Check className="size-3" /> : index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold">{item.title}</p>
                    <p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{item.prompt}</p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">Deliverable · {item.deliverable}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-border/60 bg-muted/20 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{milestone} of {MILESTONES.length} milestones</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{projectSubmitted ? "Submitted" : "In progress"}</span>
        </div>
        <div className="mt-2"><MiniProgress value={(milestone / MILESTONES.length) * 100} /></div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {!projectSubmitted ? (
          <>
            <Button type="button" variant="outline" onClick={() => setMilestone((current) => Math.min(MILESTONES.length, current + 1))} disabled={milestone >= MILESTONES.length}>
              <Check className="size-4" /> Mark milestone complete
            </Button>
            <Button type="button" onClick={submitProject} disabled={milestone < MILESTONES.length}>
              <Target className="size-4" /> Submit project
            </Button>
          </>
        ) : (
          <>
            <Button type="button" onClick={onOpenProfile}><Users className="size-4" /> Open learner profile</Button>
            <Button type="button" variant="outline" onClick={onOpenEvidence}><FileCheck2 className="size-4" /> Open evidence</Button>
          </>
        )}
      </div>

      {projectSubmitted ? (
        <div className="rounded-xl border border-emerald-300/70 bg-emerald-50 p-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-800">Ready for manager review</p>
          <p className="mt-1 text-xs leading-5 text-emerald-900">
            {projectRole} submitted the DG handoff with three milestones and a five-minute rehearsal. The decision is attached to the learner's evidence trail.
          </p>
        </div>
      ) : null}

      <div className="flex items-start gap-2 rounded-xl border border-gold/40 bg-gold/10 p-3">
        <Bot className="mt-0.5 size-4 shrink-0 text-gold-ink" />
        <p className="text-[11px] leading-5 text-foreground">
          <span className="font-semibold">Mira:</span> "A project is not a longer quiz. The handoff has to survive a shift lead who disagrees with you."
        </p>
      </div>
    </div>
  );

  const renderScene = () => {
    if (sceneId === "briefing") return renderBriefing();
    if (sceneId === "drill") return renderDrill();
    if (sceneId === "check") return renderCheck();
    return renderProject();
  };

  const renderRun = () => (
    <div className="grid gap-4 xl:grid-cols-[230px_minmax(0,1fr)_290px]">
      <div className="space-y-4">
        <StudioPanel>
          <div className="flex items-center justify-between gap-2">
            <Eyebrow>Session plan</Eyebrow>
            <span className="font-mono text-[9px] text-muted-foreground">{completed.length}/4</span>
          </div>
          <div className="mt-3 space-y-1.5">
            {SCENES.map((item, index) => {
              const Icon = item.icon;
              const done = completed.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToScene(item.id)}
                  aria-pressed={sceneId === item.id}
                  className={cn(
                    "flex w-full items-start gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors",
                    sceneId === item.id ? "border-primary/30 bg-primary/5" : "border-transparent hover:bg-muted/50",
                  )}
                >
                  <span className={cn("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border", done ? "border-emerald-500 bg-emerald-500 text-white" : sceneId === item.id ? "border-primary/30 bg-white text-primary" : "border-border bg-white text-muted-foreground")}>
                    {done ? <Check className="size-3" /> : <Icon className="size-3" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">{String(index + 1).padStart(2, "0")} · {item.kind}</span>
                    <span className="mt-0.5 block text-[11px] font-semibold leading-4">{item.title}</span>
                    <span className="mt-0.5 block text-[9px] text-muted-foreground">{item.minutes}</span>
                  </span>
                  {sceneId === item.id ? <ChevronRight className="mt-1 size-3.5 shrink-0 text-primary" /> : null}
                </button>
              );
            })}
          </div>
          <div className="mt-3 border-t border-border/60 pt-3">
            <div className="flex items-center justify-between gap-2 text-[9px] text-muted-foreground">
              <span>Session progress</span>
              <span className="font-mono">{Math.round((completed.length / SCENES.length) * 100)}%</span>
            </div>
            <div className="mt-1.5"><MiniProgress value={(completed.length / SCENES.length) * 100} /></div>
          </div>
        </StudioPanel>

        <StudioPanel className="bg-navy text-white">
          <Eyebrow tone="muted">Director</Eyebrow>
          <p className="mt-1 font-display text-sm font-bold">Mira leads. Pieter queues. Ines records.</p>
          <p className="mt-1 text-[10px] leading-4 text-white/60">
            One director chooses the next speaker. The same classroom moves work live or in replay, so the session can stream or run offline.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/60">playing · scene {SCENES.findIndex((item) => item.id === sceneId) + 1}</span>
          </div>
        </StudioPanel>
      </div>

      <div className="min-w-0 space-y-4">
        <StudioPanel>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex -space-x-1.5">
                {CAST.map((member) => <CastAvatar key={member.id} id={member.id} size="sm" />)}
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-navy/20 bg-navy text-[9px] font-semibold text-white">You</span>
              </span>
              <div>
                <p className="text-[11px] font-semibold">DG acceptance · session 2 of 3</p>
                <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">Fracht Air · Basel DG desk</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-border bg-muted/40 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">{mode} mode</span>
              <span className="rounded-full border border-emerald-300/60 bg-emerald-50 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-emerald-800">live</span>
            </div>
          </div>
        </StudioPanel>

        <StudioPanel>{renderScene()}</StudioPanel>

        <StudioPanel>
          <div className="flex items-center justify-between gap-2">
            <Eyebrow>Room transcript</Eyebrow>
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">{thinking ? "AI is thinking" : "ready"}</span>
          </div>
          <div className="mt-2 space-y-2">
            {messages.slice(-3).map((message, index) => (
              <div key={`${message.speaker}-${index}`} className={cn("rounded-lg border p-2.5", message.speaker === "you" ? "ml-8 border-primary/20 bg-primary/5" : "border-border/60 bg-background/50")}>
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">{speakerName(message.speaker)}</p>
                <p className="mt-1 text-[11px] leading-5">{message.text}</p>
              </div>
            ))}
            {thinking ? <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">Mira is preparing a response…</p> : null}
          </div>
        </StudioPanel>
      </div>

      <div className="space-y-4">
        <StudioPanel>
          <div className="flex items-center justify-between gap-2">
            <Eyebrow>Teaching team</Eyebrow>
            <span className="rounded-full border border-primary/20 bg-primary/5 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-primary">4 roles</span>
          </div>
          <div className="mt-3 space-y-2">
            {CAST.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => { setActiveSpeaker(member.id); pushMessage(member.id, member.id === "teacher" ? "The decision starts with the pack. What do you see?" : member.id === "peer" ? "I would push back on the first stop. Show me the evidence." : "I am recording the stop condition. No release without the correction."); }}
                className={cn("flex w-full items-start gap-2.5 rounded-lg border p-2 text-left transition-colors", activeSpeaker === member.id ? "border-primary/30 bg-primary/5" : "border-transparent hover:bg-muted/50")}
              >
                <CastAvatar id={member.id} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5"><span className="text-[11px] font-semibold">{member.name}</span><span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">{member.role}</span></span>
                  <span className="mt-0.5 block text-[10px] leading-4 text-muted-foreground">{member.behaviour}</span>
                  <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground/80">{member.actions}</span>
                </span>
              </button>
            ))}
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/40 p-2">
              <span className="flex size-7 items-center justify-center rounded-full border border-navy/20 bg-navy text-[9px] font-semibold text-white">You</span>
              <div className="min-w-0"><p className="text-[11px] font-semibold">Learner</p><p className="text-[9px] text-muted-foreground">Makes the decision; owns the evidence.</p></div>
            </div>
          </div>
          <div className="mt-3 flex gap-1.5">
            {(["Socratic", "Direct"] as const).map((value) => (
              <button key={value} type="button" onClick={() => { setMode(value); notify(`Teaching mode set to ${value}.`); }} aria-pressed={mode === value} className={cn("rounded-full border px-2.5 py-1 text-[10px]", mode === value ? "border-primary bg-primary text-white" : "border-border bg-white text-muted-foreground")}>{value}</button>
            ))}
          </div>
        </StudioPanel>

        <StudioPanel>
          <Eyebrow>Teaching actions</Eyebrow>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            <button type="button" onClick={() => runTeachingAction("spotlight")} aria-pressed={spotlight} className={cn("rounded-lg border p-2 text-[9px] font-medium transition-colors", spotlight ? "border-primary bg-primary text-white" : "border-border bg-white text-muted-foreground hover:border-primary/40")}><Sparkles className="mx-auto mb-1 size-3.5" /> Spotlight</button>
            <button type="button" onClick={() => runTeachingAction("whiteboard")} aria-pressed={whiteboard} className={cn("rounded-lg border p-2 text-[9px] font-medium transition-colors", whiteboard ? "border-primary bg-primary text-white" : "border-border bg-white text-muted-foreground hover:border-primary/40")}><PenLine className="mx-auto mb-1 size-3.5" /> Whiteboard</button>
            <button type="button" onClick={() => runTeachingAction("discussion")} className="rounded-lg border border-border bg-white p-2 text-[9px] font-medium text-muted-foreground transition-colors hover:border-primary/40"><MessageSquare className="mx-auto mb-1 size-3.5" /> Discuss</button>
          </div>
          <p className="mt-2 text-[9px] leading-4 text-muted-foreground">The same classroom moves work live and in replay: speech, spotlight, whiteboard, discussion and learner responses.</p>
        </StudioPanel>

        <StudioPanel>
          <Eyebrow>Ask the room</Eyebrow>
          <div className="mt-2 flex flex-wrap gap-1">
            {["Why stop for a PG mismatch?", "Who owns the hold?", "What if UN is missing?"].map((prompt) => (
              <button key={prompt} type="button" onClick={() => askRoom(prompt)} className="rounded-full border border-border bg-white px-2 py-1 text-[9px] text-muted-foreground hover:border-primary/40">{prompt}</button>
            ))}
          </div>
          <form onSubmit={(event) => { event.preventDefault(); askRoom(question); }} className="mt-2 flex gap-1.5">
            <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask the teaching team" className="min-w-0 flex-1 rounded-lg border border-border bg-white px-2.5 py-1.5 text-[11px] outline-none focus:border-primary" />
            <Button type="submit" size="sm" aria-label="Send question"><Send className="size-3.5" /></Button>
          </form>
        </StudioPanel>

        <StudioPanel>
          <div className="flex items-center justify-between gap-2">
            <Eyebrow>Evidence captured</Eyebrow>
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">{evidence.length}</span>
          </div>
          <div className="mt-2 space-y-1.5">
            {evidence.length ? evidence.map((item) => (
              <div key={item} className="flex items-start gap-1.5 rounded-lg border border-emerald-300/50 bg-emerald-50 px-2 py-1.5 text-[9px] leading-4 text-emerald-900"><Check className="mt-0.5 size-3 shrink-0" /> {item}</div>
            )            ) : <p className="text-[10px] leading-4 text-muted-foreground">Decisions and project submissions appear here, in the activity trail and in the evidence library.</p>}
          </div>
          <div className="mt-2 flex gap-1.5">
            <Button type="button" size="sm" variant="outline" className="flex-1" onClick={onOpenEvidence}><FileCheck2 className="size-3.5" /> Evidence</Button>
            <Button type="button" size="sm" variant="outline" className="flex-1" onClick={onOpenProfile}><Users className="size-3.5" /> Profile</Button>
          </div>
        </StudioPanel>
      </div>
    </div>
  );

  const renderBuild = () => (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Build studio</Eyebrow>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight">From a guide to a classroom in four scenes.</h2>
          <p className="mt-1 max-w-3xl text-xs leading-5 text-muted-foreground">
            The same source that fed the learning path also feeds the classroom. The outline chooses the scene type; the cast gets a role and a boundary; the evidence rules travel with the session.
          </p>
        </div>
        <Button type="button" variant="outline" onClick={onOpenDocuments}><FileText className="size-4" /> Open source guide</Button>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.2fr_0.9fr]">
        <StudioPanel>
          <div className="flex items-start justify-between gap-2">
            <div>
              <Eyebrow>Source document</Eyebrow>
              <p className="mt-1 font-display text-base font-bold">Air DG acceptance guide</p>
              <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">DEMO-AIR-DG-014 · Rev 7.2</p>
            </div>
            <span className="rounded-full border border-emerald-300/60 bg-emerald-50 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-emerald-800">Analysed</span>
          </div>
          <div className="mt-3 space-y-1.5">
            {SOURCE_COMPETENCIES.map((competency) => (
              <div key={competency} className="flex items-center gap-2 rounded-lg border border-border/60 px-2 py-1.5 text-[10px]"><Check className="size-3 text-primary" /> {competency}</div>
            ))}
          </div>
          <div className="mt-3 rounded-lg border border-gold/40 bg-gold/10 p-2.5 text-[10px] leading-4 text-foreground">
            Illustrative guide. Not a Fracht controlled document and not a compliance certification.
          </div>
        </StudioPanel>

        <StudioPanel>
          <div className="flex items-center justify-between gap-2">
            <Eyebrow>From guide to session</Eyebrow>
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">{generated ? "ready" : "draft"}</span>
          </div>
          <div className="mt-3 space-y-2">
            {[
              { step: "01", title: "Find the competencies", detail: "Four competencies and the observable stop conditions." },
              { step: "02", title: "Shape the session", detail: "Briefing → vocational drill → checkpoint → project." },
              { step: "03", title: "Set the roles", detail: "Instructor, peer and compliance observer, each with a clear part to play." },
            ].map((stage) => (
              <div key={stage.step} className="flex items-start gap-2 rounded-lg border border-border/60 bg-background/40 p-2.5">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/5 font-mono text-[8px] text-primary">{stage.step}</span>
                <div><p className="text-[11px] font-semibold">{stage.title}</p><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{stage.detail}</p></div>
              </div>
            ))}
          </div>
          <Button type="button" className="mt-3 w-full" onClick={generateClassroom}><Wand2 className="size-4" /> {generated ? "Regenerate classroom" : "Generate classroom"}</Button>
          {generated ? (
            <div className="mt-3 grid gap-1.5">
              {SESSION_PLAN.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-2 rounded-lg border border-border/60 px-2.5 py-1.5">
                  <div><p className="text-[10px] font-semibold">{item.label} <span className="font-normal text-muted-foreground">· {item.value}</span></p><p className="text-[9px] text-muted-foreground">{item.detail}</p></div>
                  <Check className="size-3.5 shrink-0 text-emerald-600" />
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 rounded-lg border border-dashed border-border px-3 py-4 text-center text-[10px] text-muted-foreground">Generate to turn the outline into a runnable session.</p>
          )}
        </StudioPanel>

        <StudioPanel>
          <Eyebrow>Export & publish</Eyebrow>
          <p className="mt-1 text-[11px] leading-5 text-muted-foreground">The classroom is portable: an outline for the deck owner, an offline pack for the site, and a publish action for the cohort.</p>
          <div className="mt-3 grid gap-1.5">
            <Button type="button" variant="outline" onClick={exportOutline}><Download className="size-3.5" /> Download outline</Button>
            <Button type="button" variant="outline" onClick={exportOffline}><Download className="size-3.5" /> Download offline pack</Button>
            <Button type="button" onClick={publish}><Play className="size-3.5" /> {published ? "Published" : "Publish to cohort"}</Button>
          </div>
          <div className="mt-3 space-y-1.5">
            {["outline", "html"].map((kind) => (
              <div key={kind} className="flex items-center justify-between gap-2 rounded-lg border border-border/50 px-2 py-1.5 text-[9px]">
                <span className="font-mono uppercase tracking-[0.1em] text-muted-foreground">{kind === "outline" ? "JSON outline" : "Offline HTML"}</span>
                <span className={cn("font-mono uppercase tracking-[0.1em]", exports.includes(kind) ? "text-emerald-700" : "text-muted-foreground/60")}>{exports.includes(kind) ? "Downloaded" : "Ready"}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[9px] leading-4 text-muted-foreground">This demo downloads the outline and a self-contained offline pack so the room can still see the artefact.</p>
        </StudioPanel>
      </div>

      <StudioPanel>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <Eyebrow>Learning design, made visible</Eyebrow>
            <p className="mt-1 font-display text-sm font-bold">How this classroom is built</p>
          </div>
          <span className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-primary">Illustrative · learning design</span>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Four session formats", "Slide, knowledge check, interactive practice and applied project are different learning experiences, not one long deck."],
            ["Applied task", "A real task, the tools, ordered checks, GO/STOP, consequence, success criteria and reset."],
            ["Facilitator + support", "The facilitator guides the session; each support role has a bounded part to play."],
            ["Classroom actions", "Speech, spotlight, laser, whiteboard and interactive state are the actions the facilitator can use."],
          ].map(([title, detail]) => (
            <div key={title} className="rounded-xl border border-border/60 bg-background/40 p-3">
              <p className="text-[11px] font-semibold">{title}</p>
              <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
      </StudioPanel>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-navy/20 bg-navy text-white">
        <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold">Classroom studio · learning design</p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">A classroom that can teach, challenge and record.</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-white/70">
              One guide becomes a briefing, an applied drill, a checkpoint and a project. The facilitator guides the session, the room can draw and spotlight, and every GO / STOP decision lands in the learner's evidence trail.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["Facilitator-led", "4 session formats", "GO / STOP drill", "Evidence captured"].map((tag) => (
                <span key={tag} className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-white/70">{tag}</span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {SCENES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="rounded-xl border border-white/15 bg-white/[0.04] p-2.5">
                  <Icon className="size-3.5 text-gold" />
                  <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-white/50">{item.kind}</p>
                  <p className="mt-0.5 text-[10px] font-medium leading-4 text-white/90">{item.title}</p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-4 py-2.5 sm:px-6">
          <div className="flex rounded-full border border-white/15 bg-white/[0.04] p-0.5">
            {([
              ["run", "Run classroom"],
              ["build", "Build from guide"],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                aria-pressed={tab === id}
                className={cn("rounded-full px-3 py-1.5 text-[10px] font-medium transition-colors", tab === id ? "bg-white text-navy" : "text-white/60 hover:text-white")}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="ml-auto hidden font-mono text-[8px] uppercase tracking-[0.12em] text-white/40 sm:inline">illustrative · no Fracht records</span>
          <Button type="button" size="sm" variant="outline" onClick={onOpenFacilitated} className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white">
            <Presentation className="size-3.5" /> Facilitated session
          </Button>
        </div>
      </div>

      {tab === "run" ? renderRun() : renderBuild()}
    </div>
  );
}
