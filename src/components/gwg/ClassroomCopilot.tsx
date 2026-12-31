import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Cloud,
  FileText,
  Link2,
  Loader2,
  LockKeyhole,
  RefreshCw,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONNECTION_META, COPILOT_TOOL_KEYS, useConnections, type ConnectionKey } from "@/lib/connections";
import { cn } from "@/lib/utils";

type SourceKind = "sop" | "compliance" | "app" | "hr";
type Access = "read" | "write" | "staged";
type ActionKind = "open-sop" | "open-evidence" | "open-admin" | "open-learning" | "stage-hold";

type Source = { label: string; detail: string; kind: SourceKind };
type ApiCall = { system: string; action: string; latencyMs: number; access: Access };
type CopilotAction = { kind: ActionKind; label: string };
type CopilotMessage = {
  id: string;
  role: "assistant" | "user";
  headline?: string;
  text: string;
  sources?: Source[];
  apiCalls?: ApiCall[];
  action?: CopilotAction;
};

type ClassroomCopilotProps = {
  onNotify: (message: string) => void;
  onOpenDocuments: () => void;
  onOpenAdmin: () => void;
  onOpenEvidence: () => void;
  onOpenLearning: () => void;
};

const SOURCE_META: Record<SourceKind, { label: string; icon: LucideIcon; tint: string }> = {
  sop: { label: "Company guide", icon: FileText, tint: "border-primary/25 bg-primary/5 text-primary" },
  compliance: { label: "Compliance", icon: ShieldCheck, tint: "border-amber-300/60 bg-amber-50 text-amber-800" },
  app: { label: "App system", icon: Link2, tint: "border-emerald-300/60 bg-emerald-50 text-emerald-800" },
  hr: { label: "People system", icon: Users, tint: "border-violet-300/60 bg-violet-50 text-violet-800" },
};

const ACCESS_STYLES: Record<Access, string> = {
  read: "border-emerald-300/60 bg-emerald-50 text-emerald-800",
  write: "border-amber-300/60 bg-amber-50 text-amber-800",
  staged: "border-primary/25 bg-primary/5 text-primary",
};

const API_PROBES: Record<ConnectionKey, { action: string; latencyMs: number }> = {
  tms: { action: "read shipment", latencyMs: 104 },
  hris: { action: "read worker", latencyMs: 88 },
  documents: { action: "read guide", latencyMs: 42 },
  sso: { action: "resolve identity", latencyMs: 24 },
};

function formatList(values: string[]): string {
  if (values.length <= 1) return values[0] ?? "";
  if (values.length === 2) return `${values[0]} and ${values[1]}`;
  return `${values.slice(0, -1).join(", ")} and ${values[values.length - 1]}`;
}
const SUGGESTIONS = [
  "What stops a DG acceptance?",
  "Where is FRA-4412?",
  "How do I raise a DG hold?",
  "How do I use Pyxis?",
  "What does HR system show for me?",
  "What changed in guide Rev 7.2?",
];


function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={index} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function SourceRow({ source }: { source: Source }) {
  const meta = SOURCE_META[source.kind];
  const Icon = meta.icon;
  return (
    <div className="flex items-start gap-2">
      <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border", meta.tint)}>
        <Icon className="size-3" />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold leading-4">{source.label}</p>
        <p className="text-[9px] leading-3.5 text-muted-foreground">{source.detail}</p>
      </div>
    </div>
  );
}

function AccessBadge({ access }: { access: Access }) {
  return (
    <span
      className={cn(
        "rounded-full border px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em]",
        ACCESS_STYLES[access],
      )}
    >
      {access}
    </span>
  );
}

export default function ClassroomCopilot({
  onNotify,
  onOpenDocuments,
  onOpenAdmin,
  onOpenEvidence,
  onOpenLearning,
}: ClassroomCopilotProps) {
  const { connections } = useConnections();
  const tools = COPILOT_TOOL_KEYS.map((key) => ({ key, ...CONNECTION_META[key] }));
  const connectedTools = tools.filter((tool) => connections[tool.key]);
  const disconnectedTools = tools.filter((tool) => !connections[tool.key]);
  const connectedCount = connectedTools.length;
  const averageLatency = connectedCount
    ? Math.round(connectedTools.reduce((sum, tool) => sum + API_PROBES[tool.key].latencyMs, 0) / connectedCount)
    : 0;

  const welcomeSources: Source[] = [
    ...(connections.documents
      ? [{ label: "Guide library", detail: "148 controlled documents · document system", kind: "sop" as const }]
      : []),
    { label: "Compliance rules", detail: "DGR 2026 · role-aware policy", kind: "compliance" },
    {
      label: connectedCount ? "Connected apps" : "No APIs connected",
      detail: connectedCount ? connectedTools.map((tool) => tool.name).join(" · ") : "Connect a tool in Administration",
      kind: "app",
    },
  ];

  const welcomeText = connectedCount
    ? "I’m Ori, your learning guide. I answer from your company guides, the compliance rules attached to your role, and the applications Pyxis is connected to through API. Every answer shows its sources and the reads behind it."
    : "I’m Ori, your learning guide. No external systems are connected in this demo, so I’ll only explain the workspace and the connection boundary. Reconnect a tool in Administration, then ask about a guide, a shipment or a learning record.";

  const [messages, setMessages] = useState<CopilotMessage[]>(() => [
    {
      id: "welcome",
      role: "assistant",
      headline: "Ask across the work.",
      text: welcomeText,
      sources: welcomeSources,
    },
  ]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [openTrace, setOpenTrace] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [lastCheck, setLastCheck] = useState("Not checked");
  const [staged, setStaged] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const replyTimer = useRef<number | null>(null);
  const healthTimer = useRef<number | null>(null);

  useEffect(() => {
    const viewport = scrollRef.current;
    if (viewport) viewport.scrollTop = viewport.scrollHeight;
  }, [messages, thinking]);

  useEffect(() => {
    setLastCheck("Not checked");
  }, [connectedCount]);

  useEffect(
    () => () => {
      if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
      if (healthTimer.current !== null) window.clearTimeout(healthTimer.current);
    },
    [],
  );

  const buildAnswer = (question: string): Omit<CopilotMessage, "id" | "role"> => {
    const lower = question.toLowerCase();
    const missing = (...keys: ConnectionKey[]) => keys.filter((key) => !connections[key]);
    const connectionGap = (keys: ConnectionKey[], topic: string): Omit<CopilotMessage, "id" | "role"> => {
      const names = keys.map((key) => CONNECTION_META[key].name);
      return {
        headline: `${formatList(names)} ${keys.length === 1 ? "is" : "are"} disconnected.`,
        text: `I can’t retrieve the sources for **${topic}** while ${formatList(names)} ${keys.length === 1 ? "is" : "are"} disconnected. Reconnect in **Administration → Connected tools**, then ask again. Pyxis will not answer from a source it cannot reach.`,
        sources: [
          { label: "Administration · Connected tools", detail: "Connection disabled in this demo", kind: "app" },
        ],
        action: { kind: "open-admin", label: "Open administration" },
      };
    };

    if (/(raise|stage|place|create).*(hold)|hold.*(raise|stage|place|create)/.test(lower)) {
      const missingTools = missing("tms", "documents");
      if (missingTools.length) return connectionGap(missingTools, "staging a DG hold");
      return {
        headline: "Use the scoped write action — not a free-text note.",
        text:
          "In Forwarding system, the DG panel exposes **Place DG acceptance hold**. Pyxis has a write-scoped connection for that action. It stages the write, shows the shipment and the reason, then asks for a second confirmation before anything changes. The action is attributed in the audit log.",
        sources: [
          { label: "DEMO-AIR-DG-014 §7.4", detail: "Hold, correction and release", kind: "sop" },
          { label: "Forwarding system API guide", detail: "DG hold · scoped write", kind: "app" },
          { label: "Pyxis audit policy", detail: "Attributed operational actions", kind: "compliance" },
        ],
        apiCalls: [
          { system: "document system", action: "retrieve hold procedure", latencyMs: 38, access: "read" },
          { system: "Forwarding system", action: "read shipment FRA-4412", latencyMs: 104, access: "read" },
          { system: "Forwarding system", action: "stage DG hold", latencyMs: 0, access: "staged" },
        ],
        action: { kind: "stage-hold", label: staged ? "Staged · awaiting confirmation" : "Stage hold in Forwarding system" },
      };
    }

    if (lower.includes("fra-4412") || lower.includes("shipment") || lower.includes("where is")) {
      const missingTools = missing("tms", "documents");
      if (missingTools.length) return connectionGap(missingTools, "the FRA-4412 status");
      return {
        headline: "FRA-4412 is held, not released.",
        text:
          "The demo Forwarding system record shows **FRA-4412** at the Basel DG desk, status **HOLD**, reason **PG mismatch**. It has not moved to the load plan. The hold stays until the shipper corrects the DGD; the next review is assigned to the DG desk.",
        sources: [
          { label: "Forwarding system · FRA-4412", detail: "Illustrative shipment record · status HOLD", kind: "app" },
          { label: "DEMO-AIR-DG-014 §7.3", detail: "Acceptance stop conditions · Rev 7.2", kind: "sop" },
        ],
        apiCalls: [
          { system: "Forwarding system", action: "get shipment FRA-4412", latencyMs: 104, access: "read" },
          { system: "document system", action: "retrieve acceptance gate", latencyMs: 42, access: "read" },
        ],
        action: { kind: "open-sop", label: "Open the hold procedure" },
      };
    }

    if (/(^|\b)(dg|dgr|stop|acceptance|packing|un number)(\b|$)/.test(lower)) {
      const missingTools = missing("tms", "documents");
      if (missingTools.length) return connectionGap(missingTools, "the DG acceptance decision");
      return {
        headline: "Two stop conditions — one is live in this demo shipment.",
        text:
          "Stop acceptance when the **UN number** or proper shipping name is missing, or when the **packing group** declared on the DGD does not match the package. In the demo shipment FRA-4412, the declaration says PG II while the packed goods are PG III, so the consignment is held at the Basel DG desk. The correct next step is a corrected declaration from the shipper — not a manual override.",
        sources: [
          { label: "DEMO-AIR-DG-014 §7.3", detail: "Acceptance stop conditions · Rev 7.2", kind: "sop" },
          { label: "IATA DGR 7.3", detail: "Compliance rule · 2026 edition", kind: "compliance" },
          { label: "Forwarding system · FRA-4412", detail: "Illustrative live record · PG mismatch", kind: "app" },
        ],
        apiCalls: [
          { system: "document system", action: "retrieve 3 guide passages", latencyMs: 42, access: "read" },
          { system: "Compliance rules", action: "resolve DGR 7.3", latencyMs: 31, access: "read" },
          { system: "Forwarding system", action: "get shipment FRA-4412", latencyMs: 118, access: "read" },
        ],
        action: { kind: "open-sop", label: "Open the guide" },
      };
    }

    if (lower.includes("how do i use") || lower.includes("use gwg") || lower.includes("learning path") || lower.includes("where do i") || lower.includes("navigate") || lower.includes("upload") || lower.includes("gwg help")) {
      return {
        headline: "Pyxis is the workspace around the work.",
        text:
          "Your **learning path** shows what is due and what comes next. The **Virtual Classroom** is where you practise, ask Ori and capture the decision. **Evidence** holds the dated scorecard and manager review. Managers can assign learning or open a review; admins manage the connected tools. Ori sits beside the classroom so a question does not take you out of the work.",
        sources: [
          { label: "Pyxis product guide", detail: "Learning path · classroom · evidence", kind: "sop" },
          { label: "Pyxis access policy", detail: "Employee, manager and admin views", kind: "compliance" },
          { label: "Pyxis learning path", detail: "Illustrative next assignment", kind: "sop" },
        ],
        apiCalls: [
          { system: "Pyxis learning path", action: "read next assignment", latencyMs: 14, access: "read" },
        ],
        action: { kind: "open-learning", label: "Open my learning path" },
      };
    }

    if (lower.includes("hr system") || lower.includes("learning record") || lower.includes("path") || lower.includes("progress")) {
      const missingTools = missing("hris");
      if (missingTools.length) return connectionGap(missingTools, "the HR system learning record");
      return {
        headline: "The learning record follows the person.",
        text:
          "HR system shows **M. Brunner** in Air Export, DG acceptance at **82%**, next review **scheduled**. Pyxis reads the worker, role and learning record through the HRIS API; it does not write back to HR system.",
        sources: [
          { label: "HR system · M. Brunner", detail: "Illustrative worker and learning record", kind: "hr" },
          { label: "Pyxis evidence · DEMO-SC-001", detail: "46 → 82 · 28 learners covered", kind: "sop" },
        ],
        apiCalls: [
          { system: "HR system", action: "get worker + role", latencyMs: 88, access: "read" },
          { system: "Pyxis evidence", action: "read measured scorecard", latencyMs: 12, access: "read" },
        ],
        action: { kind: "open-evidence", label: "Open the evidence" },
      };
    }

    if (lower.includes("permission") || lower.includes("access") || lower.includes("who can") || lower.includes("see my")) {
      const missingTools = missing("sso");
      if (missingTools.length) return connectionGap(missingTools, "role and permission scope");
      return {
        headline: "Permission-aware by design.",
        text:
          "I retrieve only what your role can see: your own learning record, the guides for your division and the shipments assigned to you. A manager sees team aggregates; compliance sees the audit view. Every read is scoped and logged.",
        sources: [
          { label: "identity provider · group scope", detail: "Illustrative role and group membership", kind: "hr" },
          { label: "Pyxis access policy", detail: "Role, division and assignment scopes", kind: "compliance" },
        ],
        apiCalls: [
          { system: "identity provider", action: "resolve role + groups", latencyMs: 24, access: "read" },
          { system: "Pyxis policy", action: "filter by permission", latencyMs: 9, access: "read" },
        ],
        action: { kind: "open-admin", label: "Manage connections" },
      };
    }

    if (lower.includes("change") || lower.includes("rev") || lower.includes("version") || lower.includes("what changed")) {
      const missingTools = missing("documents");
      if (missingTools.length) return connectionGap(missingTools, "the guide revision");
      return {
        headline: "Rev 7.2 changed the acceptance gate.",
        text:
          "The revision adds the **packing-group cross-check** to the DG acceptance checklist and makes the **hold reason mandatory**. The classroom, the drill and the evidence capture were regenerated from the same change.",
        sources: [
          { label: "DEMO-AIR-DG-014 · change log", detail: "Rev 7.1 → 7.2 · controlled document", kind: "sop" },
          { label: "DG acceptance program", detail: "4 modules · guided practice · applied drill", kind: "sop" },
          { label: "IATA DGR 7.3", detail: "2026 edition · cross-check requirement", kind: "compliance" },
        ],
        apiCalls: [
          { system: "document system", action: "read revision diff", latencyMs: 47, access: "read" },
          { system: "Pyxis index", action: "re-map competencies", latencyMs: 19, access: "read" },
        ],
        action: { kind: "open-sop", label: "Open the guide" },
      };
    }

    if (lower.includes("forwarding system") || lower.includes("api") || lower.includes("connect") || lower.includes("integration") || lower.includes("document system") || lower.includes("identity provider")) {
      const connectedNames = connectedTools.map((tool) => tool.name);
      const disconnectedNames = disconnectedTools.map((tool) => tool.name);
      const connectionState = disconnectedNames.length
        ? `${formatList(disconnectedNames)} ${disconnectedTools.length === 1 ? "is" : "are"} disconnected, so any answer that depends on ${disconnectedTools.length === 1 ? "it" : "them"} is paused.`
        : "Each system keeps its own source of truth.";
      return {
        headline: connectedCount === tools.length
          ? "Four systems, one answer."
          : connectedCount
            ? `${connectedCount} of ${tools.length} systems connected.`
            : "No systems connected.",
        text: connectedCount
          ? `${formatList(connectedNames)} ${connectedCount === 1 ? "is" : "are"} connected to this workspace. ${connectionState} Pyxis reads at request time and only writes where the workflow requires it.`
          : "No systems are connected in this demo. Ori will not answer from a source it cannot reach. Connect a tool in **Administration → Connected tools** to restore its reads.",
        sources: connectedCount
          ? connectedTools.map((tool): Source => ({
              label: tool.name,
              detail: `${tool.category} · ${tool.access} access`,
              kind: tool.key === "hris" || tool.key === "sso" ? "hr" : "app",
            }))
          : [{ label: "Administration · Connected tools", detail: "No external systems connected", kind: "app" }],
        apiCalls: connectedTools.map((tool): ApiCall => ({
          system: tool.name,
          ...API_PROBES[tool.key],
          access: "read",
        })),
        action: { kind: "open-admin", label: "Manage connections" },
      };
    }

    return {
      headline: "Ask a question that crosses the work.",
      text: connectedCount
        ? "Try a procedure, a live shipment or your learning record. I’ll answer from the Guide library, the compliance rule attached to your role and the connected app — and show the sources behind the answer."
        : "Ask how Pyxis works, or reconnect a tool in Administration. I won’t cite a system that is disconnected.",
      sources: [
        { label: "Guide library", detail: connections.documents ? "148 controlled documents" : "document system disconnected", kind: "sop" },
        { label: "Compliance rules", detail: "DGR 2026 · role-aware policy", kind: "compliance" },
        { label: "Connected apps", detail: connectedCount ? connectedTools.map((tool) => tool.name).join(" · ") : "None connected", kind: "app" },
      ],
      action: { kind: "open-sop", label: "Open the guide library" },
    };
  };

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || thinking) return;
    setDraft("");
    setMessages((current) => [
      ...current,
      { id: `you-${Date.now()}`, role: "user", text: trimmed },
    ]);
    setThinking(true);
    if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
    replyTimer.current = window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: `answer-${Date.now()}`, role: "assistant", ...buildAnswer(trimmed) },
      ]);
      setThinking(false);
    }, 480);
  };

  const runAction = (action: CopilotAction) => {
    if (action.kind === "open-sop") {
      onOpenDocuments();
      return;
    }
    if (action.kind === "open-evidence") {
      onOpenEvidence();
      return;
    }
    if (action.kind === "open-admin") {
      onOpenAdmin();
      return;
    }
    if (action.kind === "open-learning") {
      onOpenLearning();
      return;
    }
    if (staged) {
      onNotify("The demo hold is already staged. A second confirmation is still required.");
      return;
    }
    setStaged(true);
    setMessages((current) => [
      ...current,
      {
        id: `staged-${Date.now()}`,
        role: "assistant",
        headline: "Staged — confirmation required.",
        text:
          "The write is staged, not committed. In production, the DG supervisor receives the confirmation and the action is attributed in the audit log. This demo does not change Forwarding system.",
        sources: [
          { label: "Forwarding system · FRA-4412", detail: "Illustrative shipment · hold staged", kind: "app" },
          { label: "Pyxis audit policy", detail: "Write requires a second confirmation", kind: "compliance" },
        ],
        apiCalls: [
          { system: "Forwarding system · write scope", action: "stage DG hold", latencyMs: 0, access: "staged" },
        ],
      },
    ]);
    onNotify("DG hold staged in the demo. Supervisor confirmation required; no production record changed.");
  };

  const runHealthCheck = () => {
    if (checking) return;
    setChecking(true);
    if (healthTimer.current !== null) window.clearTimeout(healthTimer.current);
    healthTimer.current = window.setTimeout(() => {
      setChecking(false);
      setLastCheck("Just now");
      if (!connectedCount) {
        onNotify("No external systems are connected. Connect a tool in Administration to run the check.");
        return;
      }
      onNotify(`API health check passed: ${connectedCount} service${connectedCount === 1 ? "" : "s"} healthy, average ${averageLatency} ms.`);
    }, 700);
  };

  return (
    <section id="gwg-copilot" className="overflow-hidden rounded-2xl border border-border/70 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <div className="bg-navy px-4 py-4 text-white sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-gold">
              <Bot className="size-5" />
            </span>
            <div>
              <p className="font-display text-lg font-bold tracking-tight">Ori</p>
              <p className="mt-0.5 text-[10px] leading-4 text-white/60">
                Ori, Pyxis’s learning guide · for every employee · grounded in company guides, compliance and the apps you already use.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={cn(
              "rounded-full border px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em]",
              connectedCount
                ? "border-emerald-300/30 bg-emerald-400/10 text-emerald-200"
                : "border-amber-300/30 bg-amber-400/10 text-amber-200",
            )}>
              {connectedCount} API{connectedCount === 1 ? "" : "s"} connected
            </span>
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-white/60">role-aware</span>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[
            connections.documents ? "Guides · 148 docs" : "Guides · disconnected",
            "Compliance · DGR 2026",
            ...connectedTools.map((tool) => tool.name),
          ].map((chip) => (
            <span key={chip} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-white/55">
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex min-h-0 flex-col border-b border-border/60 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-2 border-b border-border/60 px-4 py-2.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Ask across the work</p>
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-emerald-700">online</span>
          </div>

          <div ref={scrollRef} className="h-[430px] space-y-3 overflow-y-auto bg-background/25 p-4">
            {messages.map((message) =>
              message.role === "user" ? (
                <div key={message.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-xl rounded-br-sm bg-navy px-3 py-2 text-[11px] leading-5 text-white">
                    {message.text}
                  </div>
                </div>
              ) : (
                <div key={message.id} className="flex items-start gap-2">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary">
                    <Bot className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="rounded-xl rounded-tl-sm border border-border/60 bg-white p-3 shadow-[0_1px_1px_rgba(16,24,40,0.02)]">
                      {message.headline ? <p className="text-[11px] font-semibold leading-4">{message.headline}</p> : null}
                      <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                        <RichText text={message.text} />
                      </p>

                      {message.sources?.length ? (
                        <div className="mt-2.5 border-t border-border/50 pt-2">
                          <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">Sources</p>
                          <div className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
                            {message.sources.map((source) => (
                              <SourceRow key={`${message.id}-${source.label}`} source={source} />
                            ))}
                          </div>
                        </div>
                      ) : null}

                      {message.apiCalls?.length ? (
                        <div className="mt-2">
                          <button
                            type="button"
                            onClick={() => setOpenTrace((current) => (current === message.id ? null : message.id))}
                            aria-expanded={openTrace === message.id}
                            className="flex w-full items-center justify-between gap-2 rounded-lg border border-border/60 bg-background/40 px-2 py-1.5 text-left font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground hover:border-primary/30"
                          >
                            <span className="flex items-center gap-1.5">
                              <Server className="size-3 text-primary" />
                              Sources checked · {message.apiCalls.length}
                            </span>
                            <ChevronDown className={cn("size-3 transition-transform", openTrace === message.id ? "rotate-180" : "")} />
                          </button>
                          {openTrace === message.id ? (
                            <div className="mt-1.5 space-y-1 rounded-lg border border-border/60 bg-white p-2">
                              {message.apiCalls.map((call) => (
                                <div key={`${message.id}-${call.system}-${call.action}`} className="flex items-start justify-between gap-2 text-[9px]">
                                  <div className="min-w-0">
                                    <p className="font-semibold">{call.system}</p>
                                    <p className="text-muted-foreground">{call.action}</p>
                                  </div>
                                  <div className="flex shrink-0 items-center gap-1.5">
                                    <AccessBadge access={call.access} />
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ) : null}

                      {message.action ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="mt-2.5"
                          disabled={message.action.kind === "stage-hold" && staged}
                          onClick={() => runAction(message.action!)}
                        >
                          {message.action.kind === "stage-hold" ? <LockKeyhole className="size-3.5" /> : <ArrowRight className="size-3.5" />}
                          {message.action.label}
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </div>
              ),
            )}

            {thinking ? (
              <div className="flex items-start gap-2">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary">
                  <Bot className="size-3.5" />
                </span>
                <div className="rounded-xl rounded-tl-sm border border-border/60 bg-white px-3 py-2.5">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:-0.2s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:-0.1s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-primary/60" />
                    <span className="ml-2 font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">retrieving sources</span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="border-t border-border/60 bg-white p-3">
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => ask(suggestion)}
                  disabled={thinking}
                  className="rounded-full border border-border bg-background px-2.5 py-1 text-[9px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground disabled:opacity-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                ask(draft);
              }}
              className="mt-2 flex gap-1.5"
            >
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask about a guide, a shipment or the app you are in…"
                aria-label="Ask Ori"
                className="min-w-0 flex-1 rounded-lg border border-border bg-white px-3 py-2 text-[11px] outline-none transition-colors focus:border-primary"
              />
              <Button type="submit" size="sm" aria-label="Send question" disabled={thinking || !draft.trim()}>
                <Send className="size-3.5" />
              </Button>
            </form>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">Reads are scoped by role · writes require confirmation</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">demo connectors</p>
            </div>
          </div>
        </div>

        <aside className="bg-background/30">
          <div className="border-b border-border/60 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary">Connected through API</p>
                <p className="mt-1 font-display text-sm font-bold">
                  {connectedCount ? `One answer, ${connectedCount} system${connectedCount === 1 ? "" : "s"}.` : "No systems connected."}
                </p>
              </div>
              <span className={cn(
                "flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em]",
                connectedCount
                  ? "border-emerald-300/60 bg-emerald-50 text-emerald-800"
                  : "border-amber-300/60 bg-amber-50 text-amber-800",
              )}>
                <span className={cn("size-1.5 rounded-full", connectedCount ? "bg-emerald-500" : "bg-amber-500")} /> {connectedCount} / {tools.length}
              </span>
            </div>
            <p className="mt-1 text-[10px] leading-4 text-muted-foreground">Ori does not copy the systems. It reads the source, at request time, with the employee’s permission.</p>

            <div className="mt-3 space-y-2">
              {connectedTools.map((app) => (
                <div key={app.name} className="rounded-lg border border-border/60 bg-white p-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <span className={cn("mt-1 size-2 shrink-0 rounded-full", app.tone)} />
                      <div>
                        <p className="text-[10px] font-semibold leading-4">{app.name} <span className="font-normal text-muted-foreground">· {app.category}</span></p>
                        <p className="text-[9px] leading-4 text-muted-foreground">{app.detail}</p>
                      </div>
                    </div>
                    <span className="flex shrink-0 items-center gap-1 font-mono text-[7px] uppercase tracking-[0.08em] text-emerald-700"><Check className="size-2.5" /> {app.access}</span>
                  </div>
                </div>
              ))}
              {!connectedCount ? (
                <div className="rounded-lg border border-dashed border-amber-300/70 bg-amber-50/60 p-2.5">
                  <p className="text-[10px] font-semibold leading-4 text-amber-900">No systems connected.</p>
                  <p className="mt-0.5 text-[9px] leading-4 text-amber-800/80">Reconnect a tool in Administration and its reads and sources return here.</p>
                </div>
              ) : null}
            </div>

            {disconnectedTools.length ? (
              <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.08em] text-muted-foreground">
                Off · {disconnectedTools.map((tool) => tool.name).join(" · ")}
              </p>
            ) : null}

            <div className="mt-3 flex items-center justify-between gap-2">
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">Last check {lastCheck}</p>
              <Button type="button" size="sm" variant="ghost" onClick={runHealthCheck} disabled={checking}>
                {checking ? <Loader2 className="size-3.5 animate-spin" /> : <RefreshCw className="size-3.5" />}
                {checking ? "Checking" : "Health check"}
              </Button>
            </div>
          </div>

          <div className="p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary">Permission boundary</p>
            <div className="mt-2 flex items-start gap-2 rounded-lg border border-gold/40 bg-gold/10 p-2.5">
              <LockKeyhole className="mt-0.5 size-3.5 shrink-0 text-gold-ink" />
              <p className="text-[10px] leading-4 text-foreground">
                Read by default. A write scope is explicit, attributed and needs a second confirmation. Your role decides what is even retrievable.
              </p>
            </div>

            <div className="mt-3 rounded-lg border border-border/60 bg-white p-2.5">
              <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground"><Workflow className="size-3 text-primary" /> Answer path</p>
              <div className="mt-2 flex items-center gap-1 text-[8px] text-muted-foreground">
                <span className="rounded border border-border bg-background px-1.5 py-0.5">Guides</span>
                <ArrowRight className="size-2.5" />
                <span className="rounded border border-border bg-background px-1.5 py-0.5">Pyxis index</span>
                <ArrowRight className="size-2.5" />
                <span className="rounded border border-primary/25 bg-primary/5 px-1.5 py-0.5 text-primary">Ori</span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-[8px] text-muted-foreground">
                <span className="rounded border border-border bg-background px-1.5 py-0.5">Forwarding system</span>
                <ArrowRight className="size-2.5" />
                <span className="rounded border border-border bg-background px-1.5 py-0.5">Scoped API</span>
                <ArrowRight className="size-2.5" />
                <span className="rounded border border-primary/25 bg-primary/5 px-1.5 py-0.5 text-primary">Answer</span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <Button type="button" size="sm" variant="outline" onClick={onOpenAdmin}><Link2 className="size-3.5" /> Manage connections</Button>
              <Button type="button" size="sm" variant="ghost" onClick={() => ask("How are the apps connected?")}><Sparkles className="size-3.5" /> Ask about the API</Button>
            </div>

            <p className="mt-3 text-[9px] leading-4 text-muted-foreground">
              Demo connectors are simulated. No Fracht, Forwarding system, HR system or document system record is contacted. In production, Pyxis uses scoped API credentials and per-role access.
            </p>

            <div className="mt-3 flex items-start gap-2 rounded-lg border border-border/60 bg-muted/30 p-2.5">
              <Cloud className="mt-0.5 size-3.5 shrink-0 text-primary" />
              <p className="text-[9px] leading-4 text-muted-foreground">
                <span className="font-semibold text-foreground">Interoperability is the point.</span> Pyxis sits between the systems of record and the work, so the learner does not have to copy data from Forwarding system into the classroom.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
