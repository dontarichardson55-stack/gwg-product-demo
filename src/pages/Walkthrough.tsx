import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { Link, useSearchParams } from "react-router";
import {
  Activity as ActivityIcon,
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Bell,
  BookOpen,
  Bot,
  Building2,
  CalendarClock,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Download,
  FileCheck2,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Mail,
  MessageSquare,
  PenLine,
  Plus,
  Presentation,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Upload,
  UserRound,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { BrandWordmark } from "@/components/gwg/bits";
import ClassroomCopilot from "@/components/gwg/ClassroomCopilot";
import ClassroomStudio from "@/components/gwg/ClassroomStudio";
import ClassroomTour from "@/components/guest/ClassroomTour";
import { Button } from "@/components/ui/button";
import { CONNECTION_META, useConnections, type ConnectionKey } from "@/lib/connections";
import { cn } from "@/lib/utils";
import {
  ACTIVITY,
  DIVISION_LABEL,
  DIVISION_TONE,
  LEARNERS,
  MEMBERS,
  NOTIFICATIONS,
  PROGRAMS,
  SAMPLE_SOP,
  SAMPLE_SOP_META,
  SCORECARDS,
  SOP_COMPETENCIES,
  type ActivityItem,
  type Division,
  type Learner,
  type LearningItem,
  type LearningStatus,
  type Member,
  type Program,
  type ProgramPhase,
  type Scorecard,
} from "@/data/walkthroughData";

type ViewId =
  | "dashboard"
  | "people"
  | "profile"
  | "programs"
  | "learning"
  | "evidence"
  | "activity"
  | "documents"
  | "coach"
  | "studio"
  | "classroom"
  | "workforce"
  | "admin";

type ProfileTab = "overview" | "learning" | "evidence" | "notes";
type CoachRole = "user" | "coach";
type CoachMessage = { role: CoachRole; text: string };
type ModalState =
  | { kind: "add-learner" }
  | { kind: "assign-learning"; learnerId?: string }
  | { kind: "review"; learnerId: string }
  | { kind: "create-program"; division?: Division }
  | { kind: "assign-program"; programId: string }
  | { kind: "invite-member" }
  | null;

const NAV_GROUPS: { label: string; items: { id: ViewId; label: string; icon: LucideIcon }[] }[] = [
  {
    label: "Workspace",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "people", label: "People", icon: Users },
      { id: "programs", label: "Programs", icon: Target },
      { id: "learning", label: "Learning", icon: GraduationCap },
      { id: "evidence", label: "Evidence", icon: FileCheck2 },
      { id: "activity", label: "Activity", icon: ActivityIcon },
    ],
  },
  {
    label: "Tools",
    items: [
      { id: "documents", label: "Documents & guides", icon: FileText },
      { id: "coach", label: "Learning Coach", icon: Bot },
      { id: "studio", label: "Classroom Studio", icon: Sparkles },
      { id: "classroom", label: "Virtual Classroom", icon: Presentation },
    ],
  },
  {
    label: "Organization",
    items: [
      { id: "workforce", label: "Workforce", icon: Building2 },
      { id: "admin", label: "Administration", icon: ShieldCheck },
    ],
  },
];

const VIEW_IDS = new Set<ViewId>(NAV_GROUPS.flatMap((group) => group.items.map((item) => item.id)));
const CONNECTION_KEYS = Object.keys(CONNECTION_META) as ConnectionKey[];

const GUIDE: { view: ViewId; label: string; detail: string }[] = [
  { view: "dashboard", label: "Dashboard", detail: "The Monday view across four teams, four programs and the next reviews." },
  { view: "people", label: "People", detail: "The full roster, with search, team filters and a working export." },
  { view: "profile", label: "Employee profile", detail: "One person's proficiency, learning path, evidence and manager notes." },
  { view: "learning", label: "Learning", detail: "The learner's week, the next assignment and the practice controls." },
  { view: "documents", label: "Documents & guides", detail: "Upload an illustrative guide, analyse it and turn it into a learning path." },
  { view: "programs", label: "Programs", detail: "The program the guide generated, its modules and its cohort." },
  { view: "evidence", label: "Evidence", detail: "Dated scorecards, a digest and an export you can hand to compliance." },
  { view: "workforce", label: "Workforce", detail: "Readiness and coverage by team, with the risk list." },
  { view: "classroom", label: "Virtual classroom", detail: "Drive the quality check session, then ask Ori across the guide, the rules and the connected apps." },
  { view: "studio", label: "Classroom Studio", detail: "A guide becomes a guided session, applied practice and evidence the learner and manager can use." },
];

const WEEK_DAYS = ["MON", "TUE", "WED", "THU", "FRI"];
const WEEK_LABELS = ["Assignment opened", "Practice completed", "Question to manager", "Retrieval review", "Manager check-in"];

const inputClass =
  "mt-1 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15";

const statusStyles: Record<Learner["status"], string> = {
  "ON TRACK": "border-emerald-300/70 bg-emerald-50 text-emerald-800",
  WATCH: "border-amber-300/70 bg-amber-50 text-amber-800",
  "NEEDS SUPPORT": "border-rose-300/70 bg-rose-50 text-rose-800",
};

const phaseStyles: Record<ProgramPhase, string> = {
  Baseline: "border-slate-300/70 bg-slate-50 text-slate-700",
  "In progress": "border-sky-300/70 bg-sky-50 text-sky-800",
  Measured: "border-emerald-300/70 bg-emerald-50 text-emerald-800",
};

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border border-border/70 bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]", className)}>
      {children}
    </section>
  );
}

function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">{eyebrow}</p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

function StatusBadge({ status }: { status: Learner["status"] }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em]", statusStyles[status])}>
      {status}
    </span>
  );
}

function PhasePill({ phase }: { phase: ProgramPhase }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em]", phaseStyles[phase])}>
      {phase}
    </span>
  );
}

function Kpi({ label, value, detail, icon: Icon }: { label: string; value: string; detail: string; icon: LucideIcon }) {
  return (
    <div className="rounded-xl border border-border/70 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">{label}</p>
          <p className="mt-2 font-display text-2xl font-bold tracking-tight">{value}</p>
        </div>
        <span className="flex size-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/5 text-primary">
          <Icon className="size-4" />
        </span>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">{detail}</p>
    </div>
  );
}

function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div
      className="h-1.5 overflow-hidden rounded-full bg-muted"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
    >
      <div className={cn("h-full rounded-full bg-primary transition-all", className)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

function Avatar({ initials, className }: { initials: string; className?: string }) {
  return (
    <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 font-display text-xs font-bold text-primary", className)}>
      {initials}
    </span>
  );
}

function EmptyState({ title, detail, action }: { title: string; detail: string; action?: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-muted/30 px-5 py-8 text-center">
      <p className="font-display text-sm font-semibold">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-muted-foreground">{detail}</p>
      {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
    </div>
  );
}

function Modal({
  title,
  subtitle,
  onClose,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-navy/40 px-4 py-8 backdrop-blur-sm sm:items-center"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-lg rounded-2xl border border-border bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border/70 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight">{title}</h2>
            {subtitle ? <p className="mt-1 text-xs leading-5 text-muted-foreground">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-5 py-4">{children}</div>
        {footer ? <div className="flex flex-wrap justify-end gap-2 border-t border-border/70 px-5 py-4">{footer}</div> : null}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-xs font-medium text-foreground">
      {label}
      {children}
    </label>
  );
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-4 right-4 z-[60] flex max-w-sm items-start gap-3 rounded-xl border border-navy/20 bg-navy px-4 py-3 text-sm text-white shadow-2xl">
      <Check className="mt-0.5 size-4 shrink-0 text-gold" />
      <p className="flex-1 leading-5">{message}</p>
      <button type="button" onClick={onClose} aria-label="Dismiss" className="text-white/60 hover:text-white">
        <X className="size-4" />
      </button>
    </div>
  );
}

function GuideBar({
  step,
  total,
  title,
  detail,
  onPrevious,
  onNext,
  onExit,
}: {
  step: number;
  total: number;
  title: string;
  detail: string;
  onPrevious: () => void;
  onNext: () => void;
  onExit: () => void;
}) {
  return (
    <div className="mb-5 rounded-2xl border border-navy/20 bg-navy px-4 py-4 text-white shadow-lg sm:px-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold">
            Guided walkthrough · step {step + 1} of {total}
          </p>
          <p className="mt-1 font-display text-base font-bold tracking-tight">{title}</p>
          <p className="mt-1 text-xs leading-5 text-white/70">{detail}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button type="button" size="sm" variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white" onClick={onPrevious} disabled={step === 0}>
            Previous
          </Button>
          <Button type="button" size="sm" className="bg-white text-navy hover:bg-white/90" onClick={onNext}>
            {step === total - 1 ? "Finish" : "Next"} <ArrowRight className="size-3.5" />
          </Button>
          <button type="button" onClick={onExit} aria-label="Exit guided walkthrough" className="rounded-md p-1.5 text-white/60 hover:bg-white/10 hover:text-white">
            <X className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function AddLearnerModal({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: (input: { name: string; role: string; division: Division; location: string; manager: string }) => void;
}) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [division, setDivision] = useState<Division>("Team A");
  const [location, setLocation] = useState("Site A");
  const [manager, setManager] = useState("Lena Vogt");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !role.trim()) return;
    onAdd({ name: name.trim(), role: role.trim(), division, location: location.trim() || "Site A", manager });
  };

  return (
    <Modal
      title="Add learner"
      subtitle="This adds a dummy learner to the demo workspace only."
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="add-learner-form">Add learner</Button>
        </>
      }
    >
      <form id="add-learner-form" onSubmit={submit} className="space-y-3">
        <Field label="Full name">
          <input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. N. Weber" autoFocus />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Role">
            <input className={inputClass} value={role} onChange={(event) => setRole(event.target.value)} placeholder="e.g. Quality reviewer" />
          </Field>
          <Field label="Division">
            <select className={inputClass} value={division} onChange={(event) => setDivision(event.target.value as Division)}>
              <option>Team A</option>
              <option>Team B</option>
              <option>Team C</option>
              <option>Team D</option>
            </select>
          </Field>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Location">
            <input className={inputClass} value={location} onChange={(event) => setLocation(event.target.value)} />
          </Field>
          <Field label="Manager">
            <select className={inputClass} value={manager} onChange={(event) => setManager(event.target.value)}>
              <option>Lena Vogt</option>
              <option>Pieter de Vries</option>
              <option>Marco Reyes</option>
            </select>
          </Field>
        </div>
      </form>
    </Modal>
  );
}

function AssignLearningModal({
  learners,
  programs,
  defaultLearnerId,
  onClose,
  onAssign,
}: {
  learners: Learner[];
  programs: Program[];
  defaultLearnerId?: string;
  onClose: () => void;
  onAssign: (learnerIds: string[], programId: string, due: string) => void;
}) {
  const [selected, setSelected] = useState<string[]>(defaultLearnerId ? [defaultLearnerId] : []);
  const [programId, setProgramId] = useState(programs[0]?.id ?? "");
  const [due, setDue] = useState("15 Dec 2026");

  const toggle = (id: string) => {
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  return (
    <Modal
      title="Assign learning"
      subtitle="Choose the people and the program. The assignment appears on their learning path immediately."
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="button" onClick={() => onAssign(selected, programId, due)}>Assign {selected.length || ""} learner{selected.length === 1 ? "" : "s"}</Button>
        </>
      }
    >
      <div className="space-y-4">
        <Field label="Program">
          <select className={inputClass} value={programId} onChange={(event) => setProgramId(event.target.value)}>
            {programs.map((program) => (
              <option key={program.id} value={program.id}>{program.name}</option>
            ))}
          </select>
        </Field>
        <Field label="Due date">
          <input className={inputClass} value={due} onChange={(event) => setDue(event.target.value)} />
        </Field>
        <div>
          <p className="text-xs font-medium">Learners</p>
          <div className="mt-2 max-h-64 space-y-1 overflow-y-auto rounded-lg border border-border/70 p-2">
            {learners.map((learner) => (
              <button
                key={learner.id}
                type="button"
                onClick={() => toggle(learner.id)}
                aria-pressed={selected.includes(learner.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
                  selected.includes(learner.id) ? "bg-primary/5" : "hover:bg-muted/60",
                )}
              >
                <span className={cn("flex size-4 items-center justify-center rounded border", selected.includes(learner.id) ? "border-primary bg-primary text-white" : "border-border")}>
                  {selected.includes(learner.id) ? <Check className="size-3" /> : null}
                </span>
                <Avatar initials={learner.initials} className="size-7 text-[10px]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium">{learner.name}</span>
                  <span className="block text-[10px] text-muted-foreground">{learner.role} · {learner.location}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}

function ReviewModal({
  learner,
  onClose,
  onComplete,
}: {
  learner: Learner;
  onClose: () => void;
  onComplete: (note: string) => void;
}) {
  const [rating, setRating] = useState(0);
  const [note, setNote] = useState("");

  return (
    <Modal
      title={`Review ${learner.name}`}
      subtitle="A short manager review. Completing it records a dummy review event and updates the next review date."
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="button" onClick={() => onComplete(note)}>Complete review</Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-border/70 bg-muted/30 p-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Current snapshot</p>
          <p className="mt-1 text-sm font-medium">{learner.name} · {learner.role}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Starting point {learner.baseline} → current {learner.current} · target {learner.target}</p>
        </div>
        <div>
          <p className="text-xs font-medium">Is the learner ready for the next applied step?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["Not yet", "With support", "Ready"].map((label, index) => (
              <button
                key={label}
                type="button"
                onClick={() => setRating(index + 1)}
                aria-pressed={rating === index + 1}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs transition-colors",
                  rating === index + 1 ? "border-primary bg-primary text-white" : "border-border bg-white text-muted-foreground hover:border-primary/40",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <Field label="Manager note">
          <textarea className={cn(inputClass, "min-h-24 resize-y")} value={note} onChange={(event) => setNote(event.target.value)} placeholder="What should the next manager see?" />
        </Field>
      </div>
    </Modal>
  );
}

function CreateProgramModal({
  defaultDivision,
  onClose,
  onCreate,
}: {
  defaultDivision?: Division;
  onClose: () => void;
  onCreate: (input: { name: string; division: Division; role: string }) => void;
}) {
  const [name, setName] = useState(defaultDivision ? `${DIVISION_LABEL[defaultDivision]} proficiency plan` : "");
  const [division, setDivision] = useState<Division>(defaultDivision ?? "Team A");
  const [role, setRole] = useState("Operations");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    onCreate({ name: name.trim(), division, role: role.trim() || "Operations" });
  };

  return (
    <Modal
      title="Create a program"
      subtitle="A new program starts at Baseline and can be assigned to a cohort immediately."
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="create-program-form">Create program</Button>
        </>
      }
    >
      <form id="create-program-form" onSubmit={submit} className="space-y-3">
        <Field label="Program name">
          <input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Quality check — 2027 refresh" autoFocus />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Division">
            <select className={inputClass} value={division} onChange={(event) => setDivision(event.target.value as Division)}>
              <option>Team A</option>
              <option>Team B</option>
              <option>Team C</option>
              <option>Team D</option>
            </select>
          </Field>
          <Field label="Role family">
            <input className={inputClass} value={role} onChange={(event) => setRole(event.target.value)} />
          </Field>
        </div>
        <p className="rounded-lg border border-border/70 bg-muted/30 px-3 py-2 text-[11px] leading-5 text-muted-foreground">
          The demo creates three starter modules so you can see the program take shape. Nothing is saved or sent.
        </p>
      </form>
    </Modal>
  );
}

function AssignProgramModal({
  program,
  learners,
  onClose,
  onAssign,
}: {
  program: Program;
  learners: Learner[];
  onClose: () => void;
  onAssign: (learnerIds: string[]) => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (id: string) => setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  return (
    <Modal
      title={`Assign ${program.name}`}
      subtitle="Selected learners get the program on their path with the program's modules."
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="button" onClick={() => onAssign(selected)}>Assign {selected.length || ""}</Button>
        </>
      }
    >
      <div className="space-y-1 rounded-lg border border-border/70 p-2">
        {learners.map((learner) => (
          <button
            key={learner.id}
            type="button"
            onClick={() => toggle(learner.id)}
            aria-pressed={selected.includes(learner.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
              selected.includes(learner.id) ? "bg-primary/5" : "hover:bg-muted/60",
            )}
          >
            <span className={cn("flex size-4 items-center justify-center rounded border", selected.includes(learner.id) ? "border-primary bg-primary text-white" : "border-border")}>
              {selected.includes(learner.id) ? <Check className="size-3" /> : null}
            </span>
            <Avatar initials={learner.initials} className="size-7 text-[10px]" />
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-medium">{learner.name}</span>
              <span className="block text-[10px] text-muted-foreground">{learner.role} · {learner.division}</span>
            </span>
          </button>
        ))}
      </div>
    </Modal>
  );
}

function InviteMemberModal({
  onClose,
  onInvite,
}: {
  onClose: () => void;
  onInvite: (input: { name: string; email: string; role: Member["role"] }) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Member["role"]>("Learner");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onInvite({ name: name.trim(), email: email.trim(), role });
  };

  return (
    <Modal
      title="Invite a member"
      subtitle="The invitation is added to the demo member list only."
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="invite-member-form">Send invite</Button>
        </>
      }
    >
      <form id="invite-member-form" onSubmit={submit} className="space-y-3">
        <Field label="Name">
          <input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. N. Weber" autoFocus />
        </Field>
        <Field label="Work email">
          <input className={inputClass} type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" />
        </Field>
        <Field label="Role">
          <select className={inputClass} value={role} onChange={(event) => setRole(event.target.value as Member["role"])}>
            <option>Learner</option>
            <option>Manager</option>
            <option>Admin</option>
          </select>
        </Field>
      </form>
    </Modal>
  );
}

function coachReply(input: string, style: "Socratic" | "Direct"): string {
  const text = input.toLowerCase();
  if (text.includes("record") || text.includes("evidence")) {
    return style === "Direct"
      ? "Start with the written standard and the request reference. Then check the request detail and the supporting record. If either is missing, stop the check and notify the quality lead."
      : "Start with the written standard and the request reference. Which request detail are you checking, and what does the supporting record show?";
  }
  if (text.includes("review") || text.includes("sign")) {
    return "Check the named reviewer, lock the evidence, and sign the dated record. If a stop condition applies, do not release: record the reason and escalate to the quality lead.";
  }
  if (text.includes("quality") || text.includes("stop condition") || text.includes("check")) {
    return style === "Direct"
      ? "Use the six-step quality check sequence. The two stop conditions to mark in the drill are a missing request reference and a supporting record that does not match. Record the decision and do not release."
      : "Which stop condition would make you stop this request, and what evidence would you record before you escalate it?";
  }
  if (text.includes("version") || text.includes("standard") || text.includes("change")) {
    return "Standard v1.4 adds the supporting record match check and the 2026 retention note. Check the owner, the effective date, and the team notice before you publish.";
  }
  return style === "Direct"
    ? "Open the learner's next assignment, check the due date, and log one practice rep. Then ask the manager for a review."
    : "What decision are you trying to make, and what would you need to see before you made it?";
}

export default function Walkthrough() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedView = searchParams.get("view");
  const [view, setView] = useState<ViewId>(requestedView && VIEW_IDS.has(requestedView as ViewId) ? (requestedView as ViewId) : "dashboard");
  const { connections, toggleConnection } = useConnections();
  const [learners, setLearners] = useState<Learner[]>(LEARNERS);
  const [programs, setPrograms] = useState<Program[]>(PROGRAMS);
  const [scorecards, setScorecards] = useState<Scorecard[]>(SCORECARDS);
  const [activity, setActivity] = useState<ActivityItem[]>(ACTIVITY);
  const [members, setMembers] = useState<Member[]>(MEMBERS);

  const [selectedLearnerId, setSelectedLearnerId] = useState("l-meier");
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  const [selectedScorecardId, setSelectedScorecardId] = useState<string | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);
  const [modal, setModal] = useState<ModalState>(null);
  const [guideStep, setGuideStep] = useState<number | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const [profileTab, setProfileTab] = useState<ProfileTab>("overview");
  const [noteDraft, setNoteDraft] = useState("");
  const [peopleSearch, setPeopleSearch] = useState("");
  const [peopleDivision, setPeopleDivision] = useState<Division | "All">("All");

  const [learningLearnerId, setLearningLearnerId] = useState("l-meier");
  const [learningWeek, setLearningWeek] = useState<string[]>([]);

  const [sopText, setSopText] = useState(SAMPLE_SOP);
  const [sopName, setSopName] = useState(SAMPLE_SOP_META.name);
  const [sopAnalysis, setSopAnalysis] = useState(false);
  const [sopProgramId, setSopProgramId] = useState<string | null>(null);
  const sopInputRef = useRef<HTMLInputElement | null>(null);

  const [coachMessages, setCoachMessages] = useState<CoachMessage[]>([
    { role: "coach", text: "I'm the demo learning coach. Ask me about a stop condition, a request detail, or what to practice next." },
    { role: "user", text: "What should I check first when a supporting record does not match?" },
    { role: "coach", text: "Start with the written standard and the request reference. Does the request detail match the supporting record?" },
  ]);
  const [coachDraft, setCoachDraft] = useState("");
  const [coachStyle, setCoachStyle] = useState<"Socratic" | "Direct">("Socratic");
  const [coachMemory, setCoachMemory] = useState<string | null>(
    "Self-reported: wants to move from checking requests to signing records.",
  );

  const [verifiedIds, setVerifiedIds] = useState<string[]>([]);
  const [activityFilter, setActivityFilter] = useState<"All" | "Reviews" | "Evidence" | "SOP">("All");
  const [newModuleName, setNewModuleName] = useState("");

  const [workspaceSettings, setWorkspaceSettings] = useState({
    managerReview: true,
    weeklyDigest: true,
    ssoEnforcement: false,
  });
  const notify = (message: string) => {
    setToast(message);
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  };

  const go = (next: ViewId) => {
    setView(next);
    const nextParams = new URLSearchParams(searchParams);
    if (next === "dashboard") nextParams.delete("view");
    else nextParams.set("view", next);
    setSearchParams(nextParams, { replace: true });
    setNotificationsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openLearner = (id: string) => {
    setSelectedLearnerId(id);
    setProfileTab("overview");
    setNoteDraft("");
    go("profile");
  };

  const startGuide = () => {
    setGuideStep(0);
    go("dashboard");
  };

  const nextGuide = () => {
    if (guideStep === null) return;
    if (guideStep >= GUIDE.length - 1) {
      setGuideStep(null);
      notify("Guided walkthrough complete. The workspace stays open for you.");
      return;
    }
    const next = guideStep + 1;
    setGuideStep(next);
    const step = GUIDE[next];
    go(step.view);
    if (step.view === "profile") {
      setSelectedLearnerId("m-brunner");
      setProfileTab("overview");
    }
  };

  const previousGuide = () => {
    if (guideStep === null || guideStep === 0) return;
    const next = guideStep - 1;
    setGuideStep(next);
    go(GUIDE[next].view);
  };

  const learner = learners.find((item) => item.id === selectedLearnerId) ?? learners[0];
  const learningLearner = learners.find((item) => item.id === learningLearnerId) ?? learners[0];
  const selectedProgram = programs.find((item) => item.id === selectedProgramId) ?? null;
  const selectedScorecard = scorecards.find((item) => item.id === selectedScorecardId) ?? null;

  const filteredLearners = useMemo(() => {
    const query = peopleSearch.trim().toLowerCase();
    return learners.filter((item) => {
      const matchesDivision = peopleDivision === "All" || item.division === peopleDivision;
      const matchesQuery = !query || `${item.name} ${item.role} ${item.location} ${item.division}`.toLowerCase().includes(query);
      return matchesDivision && matchesQuery;
    });
  }, [learners, peopleDivision, peopleSearch]);

  const divisionStats = useMemo(
    () =>
      (["Team A", "Team B", "Team C", "Team D"] as Division[]).map((division) => {
        const group = learners.filter((item) => item.division === division);
        const baseline = group.length ? Math.round(group.reduce((sum, item) => sum + item.baseline, 0) / group.length) : 0;
        const current = group.length ? Math.round(group.reduce((sum, item) => sum + item.current, 0) / group.length) : 0;
        const target = group.length ? Math.round(group.reduce((sum, item) => sum + item.target, 0) / group.length) : 0;
        return { division, count: group.length, baseline, current, target };
      }),
    [learners],
  );

  const download = (name: string, content: string, type = "application/json") => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = name;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const copyText = async (value: string, message: string) => {
    try {
      await navigator.clipboard.writeText(value);
      notify(message);
    } catch {
      notify("Copy is unavailable in this browser. The reference is visible on screen.");
    }
  };

  const addLearner = (input: { name: string; role: string; division: Division; location: string; manager: string }) => {
    const initials = input.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    const id = `learner-${Date.now()}`;
    const newLearner: Learner = {
      id,
      name: input.name,
      initials,
      role: input.role,
      division: input.division,
      location: input.location,
      manager: input.manager,
      email: `${input.name.toLowerCase().replace(/[^a-z]/g, ".")}@example.com`,
      employeeId: `FR-${Math.floor(2000 + Math.random() * 700)}`,
      startDate: "Today",
      status: "WATCH",
      baseline: 40,
      target: 80,
      current: 40,
      stepsComplete: 0,
      stepsTotal: 6,
      lastActive: "Just now",
      nextReview: "Scheduled",
      skills: [{ name: "Role foundation", score: 40, target: 80 }],
      path: [],
      managerNote: "New demo learner. Assign a program to create a path.",
      memory: "No self-reported memory yet.",
    };
    setLearners((current) => [newLearner, ...current]);
    setActivity((current) => [
      { id: `activity-${Date.now()}`, title: "Learner added", detail: `${input.name} · ${DIVISION_LABEL[input.division]}`, time: "Just now", tone: "primary" },
      ...current,
    ]);
    setModal(null);
    notify(`${input.name} added to the demo workspace.`);
  };

  const assignLearning = (learnerIds: string[], programId: string, due: string) => {
    if (!learnerIds.length) {
      notify("Select at least one learner.");
      return;
    }
    const program = programs.find((item) => item.id === programId);
    if (!program) return;
    setLearners((current) =>
      current.map((item) => {
        if (!learnerIds.includes(item.id) || item.path.some((path) => path.programId === programId)) return item;
        const newPath: LearningItem = {
          id: `assigned-${programId}-${item.id}`,
          title: program.name,
          type: `Assigned · ${program.modules.length} modules`,
          due,
          status: "NOT STARTED",
          progress: 0,
          modules: program.modules.map((module) => module.name),
          programId,
        };
        return { ...item, path: [...item.path, newPath], lastActive: "Just now" };
      }),
    );
    setPrograms((current) => current.map((item) => (item.id === programId ? { ...item, learners: item.learners + learnerIds.length } : item)));
    setActivity((current) => [
      { id: `activity-${Date.now()}`, title: "Learning assigned", detail: `${program.name} · ${learnerIds.length} learner${learnerIds.length === 1 ? "" : "s"}`, time: "Just now", tone: "primary" },
      ...current,
    ]);
    setModal(null);
    notify(`${program.name} assigned to ${learnerIds.length} learner${learnerIds.length === 1 ? "" : "s"}.`);
  };

  const completeReview = (learnerId: string, note: string) => {
    setLearners((current) =>
      current.map((item) =>
        item.id === learnerId
          ? {
              ...item,
              lastActive: "Just now",
              nextReview: "Scheduled",
              managerNote: note.trim() ? `${item.managerNote} Review note: ${note.trim()}` : item.managerNote,
            }
          : item,
      ),
    );
    const target = learners.find((item) => item.id === learnerId);
    setActivity((current) => [
      { id: `activity-${Date.now()}`, title: "Manager review completed", detail: `${target?.name ?? "Learner"} · next review scheduled`, time: "Just now", tone: "primary" },
      ...current,
    ]);
    setModal(null);
    notify("Review recorded. The next review is scheduled in the demo.");
  };

  const addNote = (learnerId: string) => {
    if (!noteDraft.trim()) return;
    setLearners((current) =>
      current.map((item) => (item.id === learnerId ? { ...item, managerNote: `${item.managerNote} ${noteDraft.trim()}` } : item)),
    );
    setNoteDraft("");
    notify("Manager note added.");
  };

  const advancePath = (learnerId: string, itemId: string) => {
    setLearners((current) =>
      current.map((item) => {
        if (item.id !== learnerId) return item;
        let completedNow = false;
        const path = item.path.map((entry) => {
          if (entry.id !== itemId) return entry;
          const progress = Math.min(100, entry.progress + 25);
          if (progress >= 100 && entry.progress < 100) completedNow = true;
          const status: LearningStatus = progress >= 100 ? "COMPLETE" : "IN PROGRESS";
          return { ...entry, progress, status };
        });
        return { ...item, path, stepsComplete: Math.min(item.stepsTotal, item.stepsComplete + (completedNow ? 1 : 0)), lastActive: "Just now" };
      }),
    );
    notify("Practice logged. Progress is updated in the demo workspace.");
  };

  const createProgram = (input: { name: string; division: Division; role: string }) => {
    const id = `program-${Date.now()}`;
    const program: Program = {
      id,
      name: input.name,
      division: input.division,
      role: input.role,
      learners: 0,
      progress: 0,
      phase: "Baseline",
      owner: "Lena Vogt",
      modules: [
        { id: `${id}-1`, name: "guide orientation", done: false },
        { id: `${id}-2`, name: "Applied knowledge check", done: false },
        { id: `${id}-3`, name: "Manager review", done: false },
      ],
    };
    setPrograms((current) => [program, ...current]);
    setSelectedProgramId(id);
    setModal(null);
    go("programs");
    notify(`Created ${program.name}. It is ready for a cohort.`);
  };

  const toggleModule = (programId: string, moduleId: string) => {
    setPrograms((current) =>
      current.map((program) => {
        if (program.id !== programId) return program;
        const modules = program.modules.map((module) => (module.id === moduleId ? { ...module, done: !module.done } : module));
        const done = modules.filter((module) => module.done).length;
        return { ...program, modules, progress: Math.round((done / Math.max(1, modules.length)) * 100), phase: done === modules.length ? "Measured" : "In progress" };
      }),
    );
    notify("Program module updated.");
  };

  const addModule = (programId: string) => {
    if (!newModuleName.trim()) return;
    setPrograms((current) =>
      current.map((program) =>
        program.id === programId
          ? { ...program, modules: [...program.modules, { id: `module-${Date.now()}`, name: newModuleName.trim(), done: false }] }
          : program,
      ),
    );
    setNewModuleName("");
    notify("Module added to the program.");
  };

  const publishProgram = (programId: string) => {
    setPrograms((current) => current.map((program) => (program.id === programId ? { ...program, phase: "In progress" } : program)));
    notify("Program published to the selected cohort.");
  };

  const generateScorecard = (programId: string) => {
    const program = programs.find((item) => item.id === programId);
    if (!program) return;
    const existing = scorecards.find((item) => item.program === program.name);
    if (existing) {
      setSelectedScorecardId(existing.id);
      go("evidence");
      notify("Existing scorecard opened.");
      return;
    }
    const baselineMap: Record<Division, [number, number]> = { "Team A": [46, 82], "Team B": [41, 78], "Team C": [38, 74], "Team D": [35, 81] };
    const [baseline, measured] = baselineMap[program.division];
    const card: Scorecard = {
      id: `DEMO-SC-${String(scorecards.length + 1).padStart(3, "0")}`,
      division: program.division,
      location: learners.find((item) => item.division === program.division)?.location ?? "Site A",
      program: program.name,
      sealed: "04 Dec 2026",
      covered: Math.max(program.learners, 12),
      baseline,
      measured,
      digest: `demo:sha256:${Math.random().toString(16).slice(2, 6)}…`,
      competencies: program.modules.map((module, index) => ({
        name: module.name,
        baseline: baseline + index,
        measured: measured - index,
      })),
    };
    setScorecards((current) => [card, ...current]);
    setSelectedScorecardId(card.id);
    go("evidence");
    notify("Scorecard generated from the program.");
  };

  const assignProgram = (programId: string, learnerIds: string[]) => {
    if (!learnerIds.length) {
      notify("Select at least one learner.");
      return;
    }
    const program = programs.find((item) => item.id === programId);
    if (!program) return;
    setPrograms((current) => current.map((item) => (item.id === programId ? { ...item, learners: item.learners + learnerIds.length } : item)));
    setLearners((current) =>
      current.map((item) =>
        learnerIds.includes(item.id) && !item.path.some((path) => path.programId === programId)
          ? {
              ...item,
              path: [
                ...item.path,
                {
                  id: `assigned-${programId}-${item.id}`,
                  title: program.name,
                  type: `Assigned · ${program.modules.length} modules`,
                  due: "15 Dec 2026",
                  status: "NOT STARTED",
                  progress: 0,
                  modules: program.modules.map((module) => module.name),
                  programId,
                },
              ],
            }
          : item,
      ),
    );
    setModal(null);
    notify(`${program.name} assigned to ${learnerIds.length} learner${learnerIds.length === 1 ? "" : "s"}.`);
  };

  const inviteMember = (input: { name: string; email: string; role: Member["role"] }) => {
    setMembers((current) => [
      ...current,
      { id: `member-${Date.now()}`, name: input.name, email: input.email, role: input.role, status: "Invited" },
    ]);
    setModal(null);
    notify(`Invite sent to ${input.email} in the demo.`);
  };

  const updateMemberRole = (id: string, role: Member["role"]) => {
    setMembers((current) => current.map((member) => (member.id === id ? { ...member, role } : member)));
    notify("Member role updated.");
  };

  const toggleSetting = (key: keyof typeof workspaceSettings) => {
    setWorkspaceSettings((current) => ({ ...current, [key]: !current[key] }));
  };

  const handleSopFile = async (file: File) => {
    const lower = file.name.toLowerCase();
    if (lower.endsWith(".pdf") || lower.endsWith(".docx")) {
      notify("This demo reads text and markdown. Load the sample guide to continue.");
      return;
    }
    const text = await file.text();
    if (!text.trim()) {
      notify("That file is empty.");
      return;
    }
    setSopText(text);
    setSopName(file.name);
    setSopAnalysis(false);
    setSopProgramId(null);
    notify(`${file.name} loaded into the demo workspace.`);
  };

  const analyzeSop = () => {
    setSopAnalysis(true);
    notify("Guide analysed. Four competencies were extracted for review.");
  };

  const buildSopProgram = () => {
    const existing = programs.find((program) => program.source === SAMPLE_SOP_META.docId);
    if (existing) {
      setSelectedProgramId(existing.id);
      go("programs");
      notify("Opening the program generated from this guide.");
      return;
    }
    const id = "sop-program";
    const program: Program = {
      id,
      name: "Quality check — guide refresh",
      division: "Team A",
      role: "Quality team · Site A",
      learners: 28,
      progress: 0,
      phase: "Baseline",
      owner: "Lena Vogt",
      source: SAMPLE_SOP_META.docId,
      modules: SOP_COMPETENCIES.map((competency, index) => ({
        id: `sop-module-${index}`,
        name: `${competency.name} · ${competency.coverage}`,
        done: false,
      })),
    };
    setPrograms((current) => [program, ...current]);
    setSopProgramId(id);
    setSelectedProgramId(id);
    go("programs");
    notify("Learning path built from the guide. Four modules are ready to publish.");
  };

  const sendCoach = (preset?: string) => {
    const text = (preset ?? coachDraft).trim();
    if (!text) return;
    setCoachMessages((current) => [...current, { role: "user", text }]);
    setCoachDraft("");
    window.setTimeout(() => {
      setCoachMessages((current) => [...current, { role: "coach", text: coachReply(text, coachStyle) }]);
    }, 450);
  };

  const forgetMemory = () => {
    setCoachMemory(null);
    notify("Demo coach memory forgotten.");
  };

  const toggleWeek = (day: string) => {
    setLearningWeek((current) => (current.includes(day) ? current.filter((item) => item !== day) : [...current, day]));
  };

  const logPractice = () => {
    setActivity((current) => [
      { id: `activity-${Date.now()}`, title: "Practice session logged", detail: `${learningLearner.name} · ${learningLearner.path[0]?.title ?? "Learning path"}`, time: "Just now", tone: "primary" },
      ...current,
    ]);
    notify("Practice session logged. The manager view is updated.");
  };

  const verifyScorecard = (id: string) => {
    setVerifiedIds((current) => (current.includes(id) ? current : [...current, id]));
    notify("Digest checked against the demo record. Verified.");
  };

  const exportScorecard = (card: Scorecard) => {
    download(`${card.id}.json`, JSON.stringify(card, null, 2));
    notify(`${card.id} exported as JSON.`);
  };

  const exportRoster = () => {
    const rows = [
      ["name", "role", "division", "location", "baseline", "current", "target", "status", "next_review"],
      ...learners.map((item) => [item.name, item.role, item.division, item.location, String(item.baseline), String(item.current), String(item.target), item.status, item.nextReview]),
    ];
    download("sample-roster.csv", rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")).join("\n"), "text/csv");
    notify("Roster exported as CSV.");
  };

  const filteredActivity = activity.filter((item) => {
    if (activityFilter === "All") return true;
    if (activityFilter === "Reviews") return /review/i.test(item.title);
    if (activityFilter === "Evidence") return /scorecard|evidence|baseline/i.test(item.title);
    return /SOP|document/i.test(item.title);
  });

  const renderDashboard = () => (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Your company · demo workspace"
        title="Good morning, Lena"
        description="A Monday view of the four sample teams. Every person, score, date and record here is illustrative; the controls are live."
        actions={
          <>
            <Button type="button" variant="outline" onClick={() => go("documents")}>
              <Upload className="size-4" /> Upload guide
            </Button>
            <Button type="button" onClick={startGuide}>
              <Sparkles className="size-4" /> Guided walkthrough
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Learners" value="126" detail="across 4 teams" icon={Users} />
        <Kpi label="Active programs" value={String(programs.length + 4)} detail="3 currently measured" icon={Target} />
        <Kpi label="Average proficiency" value="3.4 / 4" detail="illustrative cohort trend" icon={Award} />
        <Kpi label="Reviews due" value="18" detail="this week" icon={CalendarClock} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <Panel>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Baseline vs measured</p>
              <h2 className="mt-1 font-display text-lg font-bold">The change is the point.</h2>
            </div>
            <span className="rounded-full border border-border/70 bg-muted/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
              illustrative trend
            </span>
          </div>
          <div className="mt-6 flex h-52 items-end gap-3 border-b border-l border-border/60 px-3 pb-2">
            {[
              { month: "Jul", baseline: 42, measured: 56 },
              { month: "Aug", baseline: 45, measured: 61 },
              { month: "Sep", baseline: 48, measured: 68 },
              { month: "Oct", baseline: 51, measured: 73 },
              { month: "Nov", baseline: 54, measured: 78 },
              { month: "Dec", baseline: 57, measured: 82 },
            ].map((bar) => (
              <div key={bar.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="flex h-full w-full items-end justify-center gap-1">
                  <div className="w-3 rounded-t bg-slate-300 sm:w-5" style={{ height: `${bar.baseline}%` }} title={`Baseline ${bar.baseline}`} />
                  <div className="w-3 rounded-t bg-primary sm:w-5" style={{ height: `${bar.measured}%` }} title={`Measured ${bar.measured}`} />
                </div>
                <span className="font-mono text-[9px] text-muted-foreground">{bar.month}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-4 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-slate-300" /> Starting point</span>
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-primary" /> Measured</span>
          </div>
        </Panel>

        <Panel>
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Next reviews</p>
              <h2 className="mt-1 font-display text-lg font-bold">Who needs a manager.</h2>
            </div>
            <Button type="button" size="sm" variant="ghost" onClick={() => go("people")}>All people <ChevronRight className="size-3.5" /></Button>
          </div>
          <div className="mt-4 space-y-2">
            {learners.slice(0, 3).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openLearner(item.id)}
                className="flex w-full items-center gap-3 rounded-xl border border-border/60 bg-background/40 p-3 text-left transition-colors hover:border-primary/40"
              >
                <Avatar initials={item.initials} className="size-8 text-[10px]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold">{item.name}</span>
                  <span className="block truncate text-[10px] text-muted-foreground">{item.role} · {item.nextReview}</span>
                </span>
                <StatusBadge status={item.status} />
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-gold/40 bg-gold/10 p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-gold-ink">Manager note</p>
            <p className="mt-1 text-xs leading-5 text-foreground">K. Patel needs a supervised sign-off before the next review cycle.</p>
            <Button type="button" size="sm" variant="outline" className="mt-2" onClick={() => openLearner("k-tanaka")}>Open K. Tanaka</Button>
          </div>
        </Panel>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <Panel>
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Programs in focus</p>
              <h2 className="mt-1 font-display text-lg font-bold">Four teams, one standard.</h2>
            </div>
            <Button type="button" size="sm" variant="ghost" onClick={() => go("programs")}>View all <ChevronRight className="size-3.5" /></Button>
          </div>
          <div className="mt-4 space-y-3">
            {programs.slice(0, 4).map((program) => (
              <div key={program.id} className="rounded-xl border border-border/60 bg-background/40 p-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold">{program.name}</p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">{DIVISION_LABEL[program.division]} · {program.learners} learners · {program.owner}</p>
                  </div>
                  <PhasePill phase={program.phase} />
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <Progress value={program.progress} className="flex-1" />
                  <span className="w-9 text-right font-mono text-[10px] text-muted-foreground">{program.progress}%</span>
                  <Button type="button" size="sm" variant="outline" onClick={() => { setSelectedProgramId(program.id); go("programs"); }}>Open</Button>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Recent activity</p>
              <h2 className="mt-1 font-display text-lg font-bold">A dated trail.</h2>
            </div>
            <Button type="button" size="sm" variant="ghost" onClick={() => go("activity")}>View all <ChevronRight className="size-3.5" /></Button>
          </div>
          <div className="mt-4 space-y-3">
            {activity.slice(0, 4).map((item) => (
              <div key={item.id} className="flex gap-3 border-b border-border/50 pb-3 last:border-0 last:pb-0">
                <span className={cn("mt-1 size-2 shrink-0 rounded-full", item.tone === "gold" ? "bg-gold" : item.tone === "primary" ? "bg-primary" : "bg-muted-foreground/40")} />
                <div className="min-w-0">
                  <p className="text-xs font-medium">{item.title}</p>
                  <p className="mt-0.5 truncate text-[10px] text-muted-foreground">{item.detail}</p>
                  <p className="mt-1 font-mono text-[9px] text-muted-foreground/70">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );

  const renderPeople = () => (
    <div className="space-y-5">
      <PageHeader
        eyebrow="People"
        title="Every learner, one roster."
        description="Search, filter and open the full employee profile. Every person and record here is illustrative."
        actions={
          <>
            <Button type="button" variant="outline" onClick={exportRoster}><Download className="size-4" /> Export roster</Button>
            <Button type="button" onClick={() => setModal({ kind: "add-learner" })}><Plus className="size-4" /> Add learner</Button>
          </>
        }
      />

      <Panel>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              placeholder="Search name, role, office or division"
              value={peopleSearch}
              onChange={(event) => setPeopleSearch(event.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["All", "Team A", "Team B", "Team C", "Team D"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPeopleDivision(item)}
                aria-pressed={peopleDivision === item}
                className={cn(
                  "rounded-full border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors",
                  peopleDivision === item ? "border-navy bg-navy text-white" : "border-border bg-white text-muted-foreground hover:border-primary/40",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-b border-border/60 pb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
          <span>{filteredLearners.length} people</span>
          <span className="hidden sm:block">Progress · status · next review</span>
        </div>

        <div className="mt-2 divide-y divide-border/50">
          {filteredLearners.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLearner(item.id)}
              className="flex w-full flex-wrap items-center gap-3 py-3 text-left transition-colors hover:bg-muted/30"
            >
              <Avatar initials={item.initials} />
              <span className="min-w-40 flex-1">
                <span className="block text-sm font-semibold">{item.name}</span>
                <span className="block text-[10px] text-muted-foreground">{item.role} · {item.location}</span>
              </span>
              <span className="hidden w-24 sm:block">
                <span className="mb-1 flex justify-between font-mono text-[9px] text-muted-foreground"><span>{item.current}</span><span>{item.target}</span></span>
                <Progress value={item.current} />
              </span>
              <StatusBadge status={item.status} />
              <span className="hidden w-24 text-right text-[10px] text-muted-foreground md:block">{item.nextReview}</span>
              <ChevronRight className="size-4 text-muted-foreground" />
            </button>
          ))}
        </div>

        {filteredLearners.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No people match"
              detail="Clear the search or choose another division to see the roster."
              action={<Button type="button" variant="outline" onClick={() => { setPeopleSearch(""); setPeopleDivision("All"); }}>Clear filters</Button>}
            />
          </div>
        ) : null}
      </Panel>
    </div>
  );

  const renderProfile = () => {
    const profileCards = scorecards.filter((card) => card.division === learner.division);
    return (
      <div className="space-y-5">
        <button type="button" onClick={() => go("people")} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" /> All people
        </button>

        <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <Avatar initials={learner.initials} className="size-14 text-base" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-bold tracking-tight">{learner.name}</h1>
                  <StatusBadge status={learner.status} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{learner.role} · {DIVISION_LABEL[learner.division]} · {learner.location}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Manager {learner.manager} · last active {learner.lastActive}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" onClick={() => setModal({ kind: "assign-learning", learnerId: learner.id })}><BookOpen className="size-4" /> Assign learning</Button>
              <Button type="button" variant="outline" onClick={() => setModal({ kind: "review", learnerId: learner.id })}><ClipboardCheck className="size-4" /> Start review</Button>
              <Button type="button" onClick={() => { setCoachDraft(`Help ${learner.name} prepare for the next ${learner.division} review.`); go("coach"); }}><MessageSquare className="size-4" /> Message coach</Button>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border/60 bg-background/40 p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Starting point</p>
              <p className="mt-1 font-display text-2xl font-bold">{learner.baseline}</p>
            </div>
            <div className="rounded-xl border border-primary/25 bg-primary/5 p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary">Current</p>
              <p className="mt-1 font-display text-2xl font-bold text-primary">{learner.current}</p>
            </div>
            <div className="rounded-xl border border-border/60 bg-background/40 p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Target</p>
              <p className="mt-1 font-display text-2xl font-bold">{learner.target}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-border/70 pb-2">
          {([
            ["overview", "Overview"],
            ["learning", "Learning path"],
            ["evidence", "Evidence"],
            ["notes", "Notes & memory"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setProfileTab(id)}
              aria-pressed={profileTab === id}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                profileTab === id ? "bg-navy text-white" : "text-muted-foreground hover:bg-muted",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {profileTab === "overview" ? (
          <div className="grid gap-5 xl:grid-cols-[1fr_1fr]">
            <Panel>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Employee details</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {[
                  ["Employee ID", learner.employeeId],
                  ["Work email", learner.email],
                  ["Manager", learner.manager],
                  ["Start date", learner.startDate],
                  ["Next review", learner.nextReview],
                  ["Division", DIVISION_LABEL[learner.division]],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-border/60 p-3">
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
                    <p className="mt-1 break-words text-xs font-medium">{value}</p>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel>
              <div className="flex items-center justify-between">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Proficiency</p>
                <span className="font-mono text-[9px] text-muted-foreground">score / target</span>
              </div>
              <div className="mt-4 space-y-3">
                {learner.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium">{skill.name}</span>
                      <span className="font-mono text-[10px] text-muted-foreground">{skill.score} / {skill.target}</span>
                    </div>
                    <div className="mt-1.5"><Progress value={skill.score} /></div>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel className="xl:col-span-2">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Manager note</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{learner.managerNote}</p>
                </div>
                <div className="rounded-xl border border-gold/40 bg-gold/10 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-gold-ink">Coach memory</p>
                    <button type="button" onClick={forgetMemory} className="font-mono text-[9px] uppercase tracking-[0.12em] text-gold-ink underline underline-offset-2">Forget</button>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-foreground">{coachMemory ?? "No memory is stored for this demo."}</p>
                  <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">self-reported · learner-controlled</p>
                </div>
              </div>
            </Panel>
          </div>
        ) : null}

        {profileTab === "learning" ? (
          <div className="space-y-3">
            {learner.path.map((item) => {
              const finished = item.status === "COMPLETE";
              return (
                <Panel key={item.id}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold">{item.title}</h3>
                        <span className={cn("rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em]", finished ? "border-emerald-300/70 bg-emerald-50 text-emerald-800" : item.status === "IN PROGRESS" ? "border-gold/50 bg-gold/15 text-gold-ink" : "border-border bg-muted/40 text-muted-foreground")}>
                          {item.status.replace("_", " ")}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{item.type} · due {item.due}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button type="button" size="sm" variant="outline" onClick={() => { setCoachDraft(`Help me with ${item.title}.`); go("coach"); }}>Ask coach</Button>
                      <Button type="button" size="sm" onClick={() => advancePath(learner.id, item.id)}>{finished ? "Review again" : item.progress === 0 ? "Start" : "Log practice"}</Button>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <Progress value={item.progress} className="flex-1" />
                    <span className="w-9 text-right font-mono text-[10px] text-muted-foreground">{item.progress}%</span>
                  </div>
                  <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {item.modules.map((module, index) => {
                      const done = index < Math.round((item.progress / 100) * item.modules.length);
                      return (
                        <li key={module} className="flex items-center gap-2 rounded-lg border border-border/60 px-3 py-2 text-xs">
                          <span className={cn("flex size-4 items-center justify-center rounded-full border", done ? "border-primary bg-primary text-white" : "border-border")}>
                            {done ? <Check className="size-2.5" /> : null}
                          </span>
                          <span className={cn(done && "text-muted-foreground line-through")}>{module}</span>
                        </li>
                      );
                    })}
                  </ul>
                </Panel>
              );
            })}
            {learner.path.length === 0 ? (
              <EmptyState title="No learning assigned" detail="Assign a program to create this learner's path." action={<Button type="button" onClick={() => setModal({ kind: "assign-learning", learnerId: learner.id })}>Assign learning</Button>} />
            ) : null}
          </div>
        ) : null}

        {profileTab === "evidence" ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {profileCards.map((card) => (
              <Panel key={card.id}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary">{card.id}</p>
                    <h3 className="mt-1 font-display text-base font-bold">{card.program}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">Sealed {card.sealed} · {card.covered} covered</p>
                  </div>
                  <BadgeCheck className="size-5 text-primary" />
                </div>
                <div className="mt-4 flex items-end gap-2">
                  <span className="font-display text-2xl font-bold">{card.baseline}</span>
                  <ArrowRight className="mb-1 size-4 text-muted-foreground" />
                  <span className="font-display text-2xl font-bold text-primary">{card.measured}</span>
                </div>
                <Button type="button" size="sm" variant="outline" className="mt-4" onClick={() => { setSelectedScorecardId(card.id); go("evidence"); }}>Open scorecard</Button>
              </Panel>
            ))}
            {profileCards.length === 0 ? <EmptyState title="No scorecard yet" detail="Generate a scorecard from a program to attach evidence to this learner's division." action={<Button type="button" onClick={() => go("programs")}>Open programs</Button>} /> : null}
          </div>
        ) : null}

        {profileTab === "notes" ? (
          <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
            <Panel>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Manager notes</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{learner.managerNote}</p>
              <div className="mt-4">
                <Field label="Add a note">
                  <textarea className={cn(inputClass, "min-h-24 resize-y")} value={noteDraft} onChange={(event) => setNoteDraft(event.target.value)} placeholder="What should the next manager know?" />
                </Field>
                <Button type="button" className="mt-2" onClick={() => addNote(learner.id)}><PenLine className="size-4" /> Add note</Button>
              </div>
            </Panel>
            <Panel>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Coach memory</p>
              <div className="mt-3 rounded-xl border border-gold/40 bg-gold/10 p-3">
                <p className="text-xs leading-5">{coachMemory ?? "No memory is stored for this demo."}</p>
                <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">self-reported · learner-controlled</p>
                {coachMemory ? <Button type="button" size="sm" variant="outline" className="mt-3" onClick={forgetMemory}>Forget this memory</Button> : null}
              </div>
              <div className="mt-4 rounded-xl border border-border/60 p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Recent activity</p>
                <ul className="mt-2 space-y-2">
                  {activity.slice(0, 3).map((item) => (
                    <li key={item.id} className="text-xs leading-5">
                      <span className="font-medium">{item.title}</span>
                      <span className="block text-[10px] text-muted-foreground">{item.detail} · {item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Panel>
          </div>
        ) : null}
      </div>
    );
  };

  const renderLearning = () => {
    const current = learningLearner;
    return (
      <div className="space-y-5">
        <PageHeader
          eyebrow="Learning"
          title="The learner's week."
          description="A working week view: toggle the manager cadence, start an assignment, log practice and ask the coach. Every action stays in this demo."
          actions={
            <>
              <Button type="button" variant="outline" onClick={() => openLearner(current.id)}><UserRound className="size-4" /> Open profile</Button>
              <Button type="button" onClick={() => { setCoachDraft("What should I practice next?"); go("coach"); }}><MessageSquare className="size-4" /> Ask coach</Button>
            </>
          }
        />

        <Panel>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Avatar initials={current.initials} className="size-12 text-sm" />
              <div>
                <p className="font-display text-lg font-bold">{current.name}</p>
                <p className="text-xs text-muted-foreground">{current.role} · {current.location}</p>
              </div>
            </div>
            <label className="text-xs text-muted-foreground">
              View learner
              <select className={cn(inputClass, "mt-1 min-w-52")} value={current.id} onChange={(event) => setLearningLearnerId(event.target.value)}>
                {learners.map((item) => (
                  <option key={item.id} value={item.id}>{item.name} · {item.role}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex items-end gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Starting point</span>
              <span className="font-display text-xl font-bold">{current.baseline}</span>
              <ArrowRight className="mb-1 size-4 text-muted-foreground" />
              <span className="font-display text-xl font-bold text-primary">{current.current}</span>
              <span className="mb-1 font-mono text-[9px] text-muted-foreground">/ {current.target}</span>
            </div>
            <div className="min-w-40 flex-1">
              <Progress value={(current.current / current.target) * 100} />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{current.stepsComplete} of {current.stepsTotal} steps</span>
          </div>
        </Panel>

        <Panel>
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">This week</p>
              <h2 className="mt-1 font-display text-lg font-bold">The manager cadence.</h2>
            </div>
            <Button type="button" size="sm" variant="ghost" onClick={() => setLearningWeek([])}>Reset week</Button>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-5">
            {WEEK_DAYS.map((day, index) => {
              const done = learningWeek.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleWeek(day)}
                  aria-pressed={done}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-colors",
                    done ? "border-primary/40 bg-primary/5" : "border-border/60 bg-background/40 hover:border-primary/30",
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{day}</span>
                    <span className={cn("flex size-4 items-center justify-center rounded-full border", done ? "border-primary bg-primary text-white" : "border-border")}>
                      {done ? <Check className="size-2.5" /> : null}
                    </span>
                  </span>
                  <span className="mt-2 block text-xs font-medium">{WEEK_LABELS[index]}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{learningWeek.length} of 5 beats marked · demo only</p>
        </Panel>

        <div className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
          <div className="space-y-3">
            {current.path.map((item) => (
              <Panel key={item.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-bold">{item.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.type} · due {item.due}</p>
                  </div>
                  <span className={cn("rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em]", item.status === "COMPLETE" ? "border-emerald-300/70 bg-emerald-50 text-emerald-800" : item.status === "IN PROGRESS" ? "border-gold/50 bg-gold/15 text-gold-ink" : "border-border bg-muted/40 text-muted-foreground")}>
                    {item.status.replace("_", " ")}
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <Progress value={item.progress} className="flex-1" />
                  <span className="w-9 text-right font-mono text-[10px] text-muted-foreground">{item.progress}%</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button type="button" size="sm" onClick={() => advancePath(current.id, item.id)}>{item.progress === 0 ? "Start" : "Log practice"}</Button>
                  <Button type="button" size="sm" variant="outline" onClick={() => { setCoachDraft(`Help me with ${item.title}.`); go("coach"); }}>Ask coach</Button>
                </div>
              </Panel>
            ))}
            {current.path.length === 0 ? <EmptyState title="No path assigned" detail="Assign a program from the profile to create the learner's path." action={<Button type="button" onClick={() => setModal({ kind: "assign-learning", learnerId: current.id })}>Assign learning</Button>} /> : null}
          </div>

          <div className="space-y-4">
            <Panel>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Next best action</p>
              <h3 className="mt-1 font-display text-lg font-bold">{current.path[0]?.title ?? "Assign a program"}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {current.path[0] ? `Due ${current.path[0].due}. One practice rep, then the manager review.` : "No learning is assigned yet."}
              </p>
              <Button type="button" className="mt-3" onClick={current.path[0] ? () => advancePath(current.id, current.path[0].id) : () => setModal({ kind: "assign-learning", learnerId: current.id })}>
                {current.path[0] ? "Start next step" : "Assign learning"}
              </Button>
            </Panel>
            <Panel>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Quick actions</p>
              <div className="mt-3 grid gap-2">
                <Button type="button" variant="outline" onClick={logPractice}><Check className="size-4" /> Log practice session</Button>
                <Button type="button" variant="outline" onClick={() => go("classroom")}><Presentation className="size-4" /> Open classroom</Button>
                <Button type="button" variant="outline" onClick={() => go("evidence")}><FileCheck2 className="size-4" /> View evidence</Button>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    );
  };

  const renderPrograms = () => {
    if (selectedProgram) {
      const program = selectedProgram;
      const cohort = learners.filter((item) => item.division === program.division);
      return (
        <div className="space-y-5">
          <button type="button" onClick={() => { setSelectedProgramId(null); go("programs"); }} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-3.5" /> All programs
          </button>

          <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-bold tracking-tight">{program.name}</h1>
                  <PhasePill phase={program.phase} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{DIVISION_LABEL[program.division]} · {program.role} · owner {program.owner}</p>
                {program.source ? <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Source SOP · {program.source}</p> : null}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" onClick={() => setModal({ kind: "assign-program", programId: program.id })}><Users className="size-4" /> Assign learners</Button>
                <Button type="button" variant="outline" onClick={() => publishProgram(program.id)}><Upload className="size-4" /> Publish</Button>
                <Button type="button" onClick={() => generateScorecard(program.id)}><FileCheck2 className="size-4" /> Generate scorecard</Button>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-border/60 bg-background/40 p-3"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Learners</p><p className="mt-1 font-display text-xl font-bold">{program.learners}</p></div>
              <div className="rounded-xl border border-border/60 bg-background/40 p-3"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Modules</p><p className="mt-1 font-display text-xl font-bold">{program.modules.length}</p></div>
              <div className="rounded-xl border border-border/60 bg-background/40 p-3"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Progress</p><p className="mt-1 font-display text-xl font-bold">{program.progress}%</p></div>
              <div className="rounded-xl border border-border/60 bg-background/40 p-3"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Phase</p><p className="mt-1 font-display text-xl font-bold">{program.phase}</p></div>
            </div>
            <div className="mt-4"><Progress value={program.progress} /></div>
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
            <Panel>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Program modules</p>
                  <h2 className="mt-1 font-display text-lg font-bold">The path the cohort follows.</h2>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{program.modules.filter((module) => module.done).length} of {program.modules.length} complete</span>
              </div>
              <div className="mt-4 space-y-2">
                {program.modules.map((module) => (
                  <button
                    key={module.id}
                    type="button"
                    onClick={() => toggleModule(program.id, module.id)}
                    aria-pressed={module.done}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors",
                      module.done ? "border-primary/25 bg-primary/5" : "border-border/60 bg-background/40 hover:border-primary/30",
                    )}
                  >
                    <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-full border", module.done ? "border-primary bg-primary text-white" : "border-border")}>
                      {module.done ? <Check className="size-3" /> : null}
                    </span>
                    <span className="min-w-0 flex-1 text-xs font-medium">{module.name}</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{module.done ? "Complete" : "Mark complete"}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <input className={cn(inputClass, "mt-0 flex-1")} value={newModuleName} onChange={(event) => setNewModuleName(event.target.value)} placeholder="Add a module name" />
                <Button type="button" variant="outline" onClick={() => addModule(program.id)}><Plus className="size-4" /> Add module</Button>
              </div>
            </Panel>

            <Panel>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Cohort</p>
                  <h2 className="mt-1 font-display text-lg font-bold">Who is on the path.</h2>
                </div>
                <Button type="button" size="sm" variant="ghost" onClick={() => setModal({ kind: "assign-program", programId: program.id })}>Add <Plus className="size-3.5" /></Button>
              </div>
              <div className="mt-3 space-y-1">
                {cohort.slice(0, 6).map((item) => (
                  <button key={item.id} type="button" onClick={() => openLearner(item.id)} className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left hover:bg-muted/50">
                    <Avatar initials={item.initials} className="size-7 text-[10px]" />
                    <span className="min-w-0 flex-1"><span className="block text-xs font-medium">{item.name}</span><span className="block text-[10px] text-muted-foreground">{item.role}</span></span>
                    <StatusBadge status={item.status} />
                  </button>
                ))}
              </div>
              <div className="mt-4 rounded-lg border border-border/60 bg-muted/30 p-3 text-[10px] leading-5 text-muted-foreground">
                The cohort is illustrative. A real workspace scopes this list by organization, role and manager access.
              </div>
            </Panel>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <PageHeader
          eyebrow="Programs"
          title="Programs built around the work."
          description="Open a program to see its modules, cohort, progress and evidence. Create one, assign it and publish it from here."
          actions={
            <>
              <Button type="button" variant="outline" onClick={() => download("sample-programs.json", JSON.stringify(programs, null, 2))}><Download className="size-4" /> Export programs</Button>
              <Button type="button" onClick={() => setModal({ kind: "create-program" })}><Plus className="size-4" /> Create program</Button>
            </>
          }
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {programs.map((program) => (
            <Panel key={program.id}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary">{DIVISION_LABEL[program.division]} · {program.role}</p>
                  <h2 className="mt-1 font-display text-base font-bold">{program.name}</h2>
                  <p className="mt-1 text-xs text-muted-foreground">{program.learners} learners · {program.modules.length} modules · {program.owner}</p>
                </div>
                <PhasePill phase={program.phase} />
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Progress value={program.progress} className="flex-1" />
                <span className="w-9 text-right font-mono text-[10px] text-muted-foreground">{program.progress}%</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button type="button" size="sm" onClick={() => { setSelectedProgramId(program.id); go("programs"); }}>Open program</Button>
                <Button type="button" size="sm" variant="outline" onClick={() => setModal({ kind: "assign-program", programId: program.id })}>Assign learners</Button>
                <Button type="button" size="sm" variant="ghost" onClick={() => generateScorecard(program.id)}>Generate scorecard</Button>
              </div>
            </Panel>
          ))}
        </div>
      </div>
    );
  };

  const renderEvidence = () => {
    if (selectedScorecard) {
      const card = selectedScorecard;
      const verified = verifiedIds.includes(card.id);
      return (
        <div className="space-y-5">
          <button type="button" onClick={() => { setSelectedScorecardId(null); go("evidence"); }} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-3.5" /> All evidence
          </button>
          <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{card.id} · sealed {card.sealed}</p>
                <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">{card.program}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{DIVISION_LABEL[card.division]} · {card.location} · {card.covered} learners covered</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn("rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em]", verified ? "border-emerald-300/70 bg-emerald-50 text-emerald-800" : "border-amber-300/70 bg-amber-50 text-amber-800")}>
                  {verified ? "Digest verified" : "Digest not checked"}
                </span>
                <Button type="button" variant="outline" onClick={() => verifyScorecard(card.id)}><BadgeCheck className="size-4" /> Verify digest</Button>
                <Button type="button" onClick={() => exportScorecard(card)}><Download className="size-4" /> Export JSON</Button>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-border/60 bg-background/40 p-3"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Starting point</p><p className="mt-1 font-display text-2xl font-bold">{card.baseline}</p></div>
              <div className="rounded-xl border border-primary/25 bg-primary/5 p-3"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary">Measured</p><p className="mt-1 font-display text-2xl font-bold text-primary">{card.measured}</p></div>
              <div className="rounded-xl border border-border/60 bg-background/40 p-3"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Change</p><p className="mt-1 font-display text-2xl font-bold">+{card.measured - card.baseline}</p></div>
              <div className="rounded-xl border border-border/60 bg-background/40 p-3"><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Digest</p><p className="mt-1 break-all font-mono text-[10px]">{card.digest}</p></div>
            </div>
          </div>
          <Panel>
            <div className="flex items-center justify-between gap-2">
              <div><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Competency detail</p><h2 className="mt-1 font-display text-lg font-bold">What changed.</h2></div>
              <Button type="button" variant="outline" onClick={() => window.print()}><FileText className="size-4" /> Print</Button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-xs">
                <thead><tr className="border-b border-border/60 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground"><th className="py-2">Competency</th><th className="py-2 text-right">Starting point</th><th className="py-2 text-right">Measured</th><th className="py-2 text-right">Change</th></tr></thead>
                <tbody>
                  {card.competencies.map((competency) => (
                    <tr key={competency.name} className="border-b border-border/40 last:border-0">
                      <td className="py-2.5">{competency.name}</td>
                      <td className="py-2.5 text-right font-mono text-muted-foreground">{competency.baseline}</td>
                      <td className="py-2.5 text-right font-mono text-primary">{competency.measured}</td>
                      <td className="py-2.5 text-right font-mono">+{competency.measured - competency.baseline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 rounded-lg border border-border/60 bg-muted/30 px-3 py-2 text-[10px] leading-5 text-muted-foreground">Illustrative record. Not a compliance certification. The digest is a demo integrity reference, not a legal attestation.</p>
          </Panel>
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <PageHeader
          eyebrow="Evidence"
          title="Dated proof, not completion rates."
          description="Four illustrative scorecards, each with a starting point, a measured result and a digest. Open one, verify it, export it."
          actions={
            <>
              <Button type="button" variant="outline" onClick={() => { setVerifiedIds(scorecards.map((card) => card.id)); notify("All demo digests checked."); }}><BadgeCheck className="size-4" /> Verify all</Button>
              <Button type="button" onClick={() => { download("sample-scorecards.json", JSON.stringify(scorecards, null, 2)); notify("All scorecards exported as JSON."); }}><Download className="size-4" /> Export all</Button>
            </>
          }
        />
        {activity.filter((item) => item.title === "Classroom evidence captured").length ? (
          <Panel>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Classroom evidence · live</p>
                <h2 className="mt-1 font-display text-lg font-bold">Captured in the studio.</h2>
                <p className="mt-1 text-xs text-muted-foreground">A GO / STOP decision or a submitted project from the AI classroom, ready for the manager review.</p>
              </div>
              <Button type="button" size="sm" variant="outline" onClick={() => go("studio")}><Sparkles className="size-3.5" /> Open studio</Button>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {activity.filter((item) => item.title === "Classroom evidence captured").map((item) => (
                <div key={item.id} className="flex items-start gap-2 rounded-xl border border-emerald-300/60 bg-emerald-50 px-3 py-2.5">
                  <FileCheck2 className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                  <div>
                    <p className="text-xs font-semibold text-emerald-950">{item.detail}</p>
                    <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-emerald-800/70">{item.time} · M. Brunner</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        ) : null}
        <div className="grid gap-4 lg:grid-cols-2">
          {scorecards.map((card) => (
            <Panel key={card.id}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary">{card.id} · sealed {card.sealed}</p>
                  <h2 className="mt-1 font-display text-base font-bold">{card.program}</h2>
                  <p className="mt-1 text-xs text-muted-foreground">{DIVISION_LABEL[card.division]} · {card.location} · {card.covered} covered</p>
                </div>
                <span className={cn("rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em]", verifiedIds.includes(card.id) ? "border-emerald-300/70 bg-emerald-50 text-emerald-800" : "border-border bg-muted/40 text-muted-foreground")}>
                  {verifiedIds.includes(card.id) ? "Verified" : "Demo record"}
                </span>
              </div>
              <div className="mt-4 flex items-end gap-2">
                <span className="font-display text-2xl font-bold">{card.baseline}</span>
                <ArrowRight className="mb-1 size-4 text-muted-foreground" />
                <span className="font-display text-2xl font-bold text-primary">{card.measured}</span>
                <span className="mb-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">+{card.measured - card.baseline}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button type="button" size="sm" onClick={() => { setSelectedScorecardId(card.id); go("evidence"); }}>Open scorecard</Button>
                <Button type="button" size="sm" variant="outline" onClick={() => verifyScorecard(card.id)}>Verify digest</Button>
                <Button type="button" size="sm" variant="ghost" onClick={() => exportScorecard(card)}>Export</Button>
                <Button type="button" size="sm" variant="ghost" onClick={() => void copyText(`${card.id} · ${card.digest}`, "Reference copied.")}>Copy reference</Button>
              </div>
            </Panel>
          ))}
        </div>
        <p className="text-center font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Not a compliance certification · illustrative records only</p>
      </div>
    );
  };

  const renderActivity = () => (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Activity"
        title="A dated trail across the workspace."
        description="Reviews, baselines, evidence and document events. Filter the demo feed or export it."
        actions={
          <>
            <Button type="button" variant="outline" onClick={() => { download("sample-activity.json", JSON.stringify(activity, null, 2)); notify("Activity exported as JSON."); }}><Download className="size-4" /> Export activity</Button>
            <Button type="button" onClick={() => notify("All demo notifications marked read.")}>Mark all read</Button>
          </>
        }
      />
      <Panel>
        <div className="flex flex-wrap gap-1.5">
          {(["All", "Reviews", "Evidence", "SOP"] as const).map((filter) => (
            <button key={filter} type="button" onClick={() => setActivityFilter(filter)} aria-pressed={activityFilter === filter} className={cn("rounded-full border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em]", activityFilter === filter ? "border-navy bg-navy text-white" : "border-border bg-white text-muted-foreground")}>
              {filter}
            </button>
          ))}
        </div>
        <div className="mt-5 space-y-0">
          {filteredActivity.map((item, index) => (
            <div key={item.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className={cn("flex size-8 items-center justify-center rounded-full border", item.tone === "gold" ? "border-gold/50 bg-gold/15 text-gold-ink" : item.tone === "primary" ? "border-primary/20 bg-primary/5 text-primary" : "border-border bg-muted/40 text-muted-foreground")}>
                  {item.tone === "gold" ? <FileText className="size-3.5" /> : item.tone === "primary" ? <Check className="size-3.5" /> : <Clock3 className="size-3.5" />}
                </span>
                {index < filteredActivity.length - 1 ? <span className="my-1 min-h-7 w-px flex-1 bg-border/70" /> : null}
              </div>
              <div className="pb-5">
                <p className="text-sm font-medium">{item.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground/70">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
        {filteredActivity.length === 0 ? <EmptyState title="No activity in this filter" detail="Choose another filter to see the demo timeline." action={<Button type="button" variant="outline" onClick={() => setActivityFilter("All")}>Show all activity</Button>} /> : null}
      </Panel>
    </div>
  );

  const renderDocuments = () => (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Documents & guides"
        title="Turn an SOP into a learning path."
        description="Upload a text SOP or use the illustrative quality check standard. Analyse it, map the competencies and build the program."
        actions={
          <>
            <Button type="button" variant="outline" onClick={() => sopInputRef.current?.click()}><Upload className="size-4" /> Upload guide</Button>
            <Button type="button" onClick={() => { download(`${sopName.replace(/\.[^.]+$/, "")}.txt`, sopText, "text/plain"); notify("SOP downloaded as text."); }}><Download className="size-4" /> Download</Button>
          </>
        }
      />

      <input
        ref={sopInputRef}
        type="file"
        accept=".txt,.md,.csv,.pdf,.docx"
        className="hidden"
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          const file = event.target.files?.[0];
          if (file) void handleSopFile(file);
          event.target.value = "";
        }}
      />

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.3fr]">
        <div className="space-y-4">
          <Panel>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Source document</p>
            <div
              role="button"
              tabIndex={0}
              onClick={() => sopInputRef.current?.click()}
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") sopInputRef.current?.click(); }}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => { event.preventDefault(); const file = event.dataTransfer.files?.[0]; if (file) void handleSopFile(file); }}
              className="mt-3 cursor-pointer rounded-xl border-2 border-dashed border-border bg-background/40 px-4 py-7 text-center transition-colors hover:border-primary/40 hover:bg-primary/[0.02]"
            >
              <Upload className="mx-auto size-6 text-muted-foreground" />
              <p className="mt-2 text-sm font-semibold">Drop an SOP here</p>
              <p className="mt-1 text-[10px] leading-5 text-muted-foreground">Text or Markdown is read in the browser. PDF and DOCX are not parsed in this demo; use the loaded sample or choose a text file.</p>
              <Button type="button" size="sm" variant="outline" className="mt-3" onClick={(event) => { event.stopPropagation(); sopInputRef.current?.click(); }}>Choose a file</Button>
            </div>

            <div className="mt-4 rounded-xl border border-border/60 p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold">{sopName}</p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{SAMPLE_SOP_META.docId} · Rev {SAMPLE_SOP_META.revision} · {SAMPLE_SOP_META.owner}</p>
                </div>
                <span className="rounded-full border border-emerald-300/70 bg-emerald-50 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-emerald-800">Loaded</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button type="button" size="sm" variant="outline" onClick={() => sopInputRef.current?.click()}>Replace file</Button>
                <Button type="button" size="sm" variant="ghost" onClick={() => { setSopText(SAMPLE_SOP); setSopName(SAMPLE_SOP_META.name); setSopAnalysis(false); setSopProgramId(null); notify("Sample SOP loaded."); }}>Load sample SOP</Button>
              </div>
            </div>
          </Panel>

          <Panel>
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">SOP analysis</p>
                <h2 className="mt-1 font-display text-lg font-bold">From document to demonstrated proficiency.</h2>
              </div>
              <ClipboardCheck className="size-5 text-primary" />
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">The demo maps the SOP to four competencies and proposes a four-module path. Nothing is sent to a model.</p>
            <Button type="button" className="mt-3 w-full" onClick={analyzeSop}><ClipboardCheck className="size-4" /> Analyse SOP</Button>
            {sopAnalysis ? (
              <div className="mt-4 space-y-2">
                {SOP_COMPETENCIES.map((competency) => (
                  <div key={competency.name} className="rounded-lg border border-border/60 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium">{competency.name}</p>
                      <span className="font-mono text-[9px] text-muted-foreground">{competency.weight}%</span>
                    </div>
                    <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">Coverage {competency.coverage}</p>
                  </div>
                ))}
                <Button type="button" className="w-full" onClick={buildSopProgram}><Target className="size-4" /> Build learning path</Button>
                {sopProgramId ? <Button type="button" variant="outline" className="w-full" onClick={() => { setSelectedProgramId(sopProgramId); go("programs"); }}>Open generated program</Button> : null}
              </div>
            ) : null}
          </Panel>
        </div>

        <Panel>
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/60 pb-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Document preview</p>
              <h2 className="mt-1 font-display text-lg font-bold">{SAMPLE_SOP_META.title}</h2>
              <p className="mt-1 text-[10px] text-muted-foreground">{SAMPLE_SOP_META.docId} · Revision {SAMPLE_SOP_META.revision} · Effective {SAMPLE_SOP_META.effective} · {SAMPLE_SOP_META.pages} pages</p>
            </div>
            <span className="rounded-full border border-gold/50 bg-gold/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-gold-ink">Illustrative SOP</span>
          </div>
          <div className="mt-4 max-h-[560px] overflow-auto rounded-xl border border-border/60 bg-background/50 p-4 font-mono text-[10.5px] leading-5 whitespace-pre-wrap text-foreground">
            {sopText}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">General quality-check example · not a company-controlled document</p>
            <Button type="button" size="sm" variant="ghost" onClick={() => void copyText(`${SAMPLE_SOP_META.docId} · Rev ${SAMPLE_SOP_META.revision}`, "Document reference copied.")}>Copy reference</Button>
          </div>
        </Panel>
      </div>
    </div>
  );

  const renderCoach = () => (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Learning Coach"
        title="A coach that asks before it tells."
        description="An illustrative coach. Send a question, choose a style, and use the learner-controlled memory controls."
        actions={
          <>
            <Button type="button" variant="outline" onClick={() => { setCoachMessages([{ role: "coach", text: "New demo conversation. What are you working on?" }]); setCoachDraft(""); notify("Started a new demo conversation."); }}>New conversation</Button>
            <Button type="button" onClick={() => { setCoachDraft("What should I practice next?"); notify("Draft ready below. Press Send."); }}><MessageSquare className="size-4" /> Draft a question</Button>
          </>
        }
      />
      <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <Panel className="flex min-h-[520px] flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/5 text-primary"><Bot className="size-4" /></span>
              <div><p className="text-sm font-semibold">Pyxis Coach</p><p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">Illustrative · not live AI</p></div>
            </div>
            <span className="rounded-full border border-border bg-muted/40 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">{coachStyle} mode</span>
          </div>
          <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
            {coachMessages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={cn("max-w-[88%] rounded-xl border p-3 text-xs leading-5", message.role === "user" ? "ml-auto border-primary/20 bg-primary/5" : "border-border/60 bg-background/50")}>
                <p className="mb-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">{message.role === "user" ? "You" : "Pyxis Coach"}</p>
                <p>{message.text}</p>
              </div>
            ))}
          </div>
          <form onSubmit={(event) => { event.preventDefault(); sendCoach(); }} className="mt-4 flex gap-2 border-t border-border/60 pt-3">
            <input className={cn(inputClass, "mt-0 flex-1")} value={coachDraft} onChange={(event) => setCoachDraft(event.target.value)} placeholder="Ask about a stop condition, a supporting record or what to practice next" />
            <Button type="submit" aria-label="Send message"><Send className="size-4" /> Send</Button>
          </form>
        </Panel>

        <div className="space-y-4">
          <Panel>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Suggested prompts</p>
            <div className="mt-3 grid gap-2">
              {[
                "What are the two stop conditions?",
                "How do I check a record that does not match?",
                "What should I practice next?",
                "How does a quality check decision work?",
              ].map((prompt) => (
                <button key={prompt} type="button" onClick={() => sendCoach(prompt)} className="rounded-lg border border-border/60 px-3 py-2 text-left text-xs transition-colors hover:border-primary/40 hover:bg-muted/30">{prompt}</button>
              ))}
            </div>
          </Panel>
          <Panel>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Coach style</p>
            <div className="mt-2 flex gap-2">
              {(["Socratic", "Direct"] as const).map((style) => (
                <button key={style} type="button" onClick={() => { setCoachStyle(style); notify(`Coach style set to ${style}.`); }} aria-pressed={coachStyle === style} className={cn("rounded-full border px-3 py-1.5 text-xs", coachStyle === style ? "border-primary bg-primary text-white" : "border-border bg-white text-muted-foreground")}>{style}</button>
              ))}
            </div>
          </Panel>
          <Panel>
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Memory</p>
              {coachMemory ? <button type="button" onClick={forgetMemory} className="font-mono text-[9px] uppercase tracking-[0.12em] text-gold-ink underline underline-offset-2">Forget</button> : null}
            </div>
            <p className="mt-2 text-xs leading-5">{coachMemory ?? "No memory is stored for this demo."}</p>
            <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">self-reported · learner-controlled</p>
          </Panel>
        </div>
      </div>
    </div>
  );

  const renderStudio = () => (
    <ClassroomStudio
      onNotify={notify}
      onCaptureEvidence={(label) => {
        setActivity((current) => [
          { id: `activity-${Date.now()}`, title: "Classroom evidence captured", detail: `${label} · Quality check`, time: "Just now", tone: "primary" },
          ...current,
        ]);
        notify(`Evidence captured: ${label}.`);
      }}
      onOpenEvidence={() => { setSelectedScorecardId("DEMO-SC-001"); go("evidence"); }}
      onOpenFacilitated={() => go("classroom")}
      onOpenProfile={() => openLearner("m-brunner")}
      onOpenDocuments={() => go("documents")}
    />
  );

  const renderClassroom = () => (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Virtual Classroom"
        title="Practice that becomes applied judgment."
        description="Drive the deck, then ask Ori across the SOP, the compliance rule and the connected apps. Every answer shows its sources."
        actions={
          <>
            <Button type="button" onClick={() => document.getElementById("gwg-copilot")?.scrollIntoView({ behavior: "smooth", block: "start" })}><MessageSquare className="size-4" /> Ask Ori</Button>
            <Button type="button" variant="outline" onClick={() => go("studio")}><Sparkles className="size-4" /> Classroom Studio</Button>
            <Button type="button" variant="outline" onClick={() => openLearner("m-brunner")}><UserRound className="size-4" /> Open M. Brunner</Button>
            <Button type="button" variant="outline" onClick={() => go("evidence")}><FileCheck2 className="size-4" /> Open evidence</Button>
          </>
        }
      />
      <ClassroomCopilot
        onNotify={notify}
        onOpenDocuments={() => go("documents")}
        onOpenAdmin={() => go("admin")}
        onOpenEvidence={() => { setSelectedScorecardId("DEMO-SC-001"); go("evidence"); }}
        onOpenLearning={() => go("learning")}
      />
      <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <Panel>
          <ClassroomTour />
        </Panel>
        <div className="space-y-4">
          <Panel>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Why this matters</p>
            <ul className="mt-3 space-y-3 text-xs leading-5 text-muted-foreground">
              <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" /> The deck is not a video. The learner makes a quality check decision on a request pack.</li>
              <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" /> Ori answers from the SOP, the compliance rule and the connected app—not a generic model.</li>
              <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" /> Every read names its source; a write is staged behind a second confirmation.</li>
              <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" /> The operations system, HR system, document system and identity provider keep their own source of truth. The demo connectors are simulated.</li>
            </ul>
            <div className="mt-4 grid gap-2">
              <Button type="button" variant="outline" onClick={() => { setCoachDraft("Help me prepare for the quality check drill."); go("coach"); }}><MessageSquare className="size-4" /> Ask coach</Button>
              <Button type="button" variant="outline" onClick={() => openLearner("m-brunner")}><UserRound className="size-4" /> Open learner profile</Button>
            </div>
          </Panel>
          <Panel>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Linked evidence</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">The Team A cohort has a sealed scorecard: DEMO-SC-001, 46 → 82, 28 covered.</p>
            <Button type="button" size="sm" className="mt-3" onClick={() => { setSelectedScorecardId("DEMO-SC-001"); go("evidence"); }}>Open DEMO-SC-001</Button>
          </Panel>
        </div>
      </div>
    </div>
  );

  const renderWorkforce = () => (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Workforce"
        title="Readiness across the network."
        description="A high-level view of proficiency and coverage across teams. The values are illustrative, the navigation and exports are live."
        actions={
          <>
            <Button type="button" variant="outline" onClick={() => { download("sample-workforce.json", JSON.stringify(divisionStats, null, 2)); notify("Workforce view exported as JSON."); }}><Download className="size-4" /> Export view</Button>
            <Button type="button" onClick={() => setModal({ kind: "create-program", division: "Team A" })}><Plus className="size-4" /> Create development plan</Button>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {divisionStats.map((stat) => (
          <Panel key={stat.division}>
            <div className="flex items-center justify-between gap-2">
              <span className={cn("rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em]", DIVISION_TONE[stat.division])}>{DIVISION_LABEL[stat.division]}</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{stat.count} people</span>
            </div>
            <p className="mt-3 font-display text-2xl font-bold">{stat.current}<span className="text-sm font-medium text-muted-foreground"> / {stat.target}</span></p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">Average current vs target</p>
            <div className="mt-3"><Progress value={(stat.current / stat.target) * 100} /></div>
            <div className="mt-3 flex gap-2">
              <Button type="button" size="sm" variant="outline" onClick={() => { setPeopleDivision(stat.division); go("people"); }}>Open people</Button>
              <Button type="button" size="sm" variant="ghost" onClick={() => setModal({ kind: "create-program", division: stat.division })}>Create plan</Button>
            </div>
          </Panel>
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
        <Panel>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Readiness by team</p>
          <h2 className="mt-1 font-display text-lg font-bold">Starting point vs current.</h2>
          <div className="mt-5 space-y-4">
            {divisionStats.map((stat) => (
              <div key={stat.division}>
                <div className="flex items-center justify-between gap-2 text-xs"><span className="font-medium">{DIVISION_LABEL[stat.division]}</span><span className="font-mono text-[10px] text-muted-foreground">{stat.baseline} → {stat.current}</span></div>
                <div className="mt-1.5 flex gap-1"><Progress value={stat.baseline} className="flex-1 bg-slate-300" /><Progress value={stat.current} className="flex-1" /></div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-4 text-[10px] text-muted-foreground"><span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-slate-300" /> Baseline</span><span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-primary" /> Current</span></div>
        </Panel>
        <Panel>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Coverage risks</p>
          <h2 className="mt-1 font-display text-lg font-bold">Who needs a manager first.</h2>
          <div className="mt-4 space-y-2">
            {learners.filter((item) => item.status !== "ON TRACK").map((item) => (
              <button key={item.id} type="button" onClick={() => openLearner(item.id)} className="flex w-full items-center gap-2.5 rounded-lg border border-border/60 p-2.5 text-left hover:border-primary/40">
                <Avatar initials={item.initials} className="size-8 text-[10px]" />
                <span className="min-w-0 flex-1"><span className="block text-xs font-medium">{item.name}</span><span className="block text-[10px] text-muted-foreground">{item.role} · {item.location}</span></span>
                <StatusBadge status={item.status} />
              </button>
            ))}
          </div>
          <Button type="button" variant="outline" className="mt-3 w-full" onClick={() => { setPeopleDivision("All"); go("people"); }}>Open the full roster</Button>
        </Panel>
      </div>
    </div>
  );

  const renderAdmin = () => (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Administration"
        title="The workspace behind the workspace."
        description="Members, roles, settings and connected tools. Every control works in this demo; no company records are touched."
        actions={
          <>
            <Button type="button" variant="outline" onClick={() => setModal({ kind: "invite-member" })}><Plus className="size-4" /> Invite member</Button>
            <Button type="button" onClick={() => notify("Workspace settings saved in the demo.")}>Save changes</Button>
          </>
        }
      />
      <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
        <Panel>
          <div className="flex items-center justify-between gap-2">
            <div><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Members</p><h2 className="mt-1 font-display text-lg font-bold">Who can enter.</h2></div>
            <Button type="button" size="sm" variant="outline" onClick={() => setModal({ kind: "invite-member" })}><Mail className="size-3.5" /> Invite</Button>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead><tr className="border-b border-border/60 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground"><th className="py-2">Member</th><th className="py-2">Role</th><th className="py-2">Status</th></tr></thead>
              <tbody>
                {members.map((member) => (
                  <tr key={member.id} className="border-b border-border/40 last:border-0">
                    <td className="py-2.5"><p className="font-medium">{member.name}</p><p className="mt-0.5 text-[10px] text-muted-foreground">{member.email}</p></td>
                    <td className="py-2.5">
                      <select className="rounded-lg border border-border bg-white px-2 py-1 text-xs" value={member.role} onChange={(event) => updateMemberRole(member.id, event.target.value as Member["role"])}>
                        <option>Admin</option><option>Manager</option><option>Learner</option>
                      </select>
                    </td>
                    <td className="py-2.5"><span className={cn("rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em]", member.status === "Active" ? "border-emerald-300/70 bg-emerald-50 text-emerald-800" : "border-amber-300/70 bg-amber-50 text-amber-800")}>{member.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Workspace settings</p>
            <div className="mt-3 space-y-3">
              {([
                ["managerReview", "Manager review required", "A manager must sign off before a scorecard is sealed."],
                ["weeklyDigest", "Weekly digest", "Send managers a Monday summary of reviews and practice."],
                ["ssoEnforcement", "Require SSO", "Members must use the connected identity provider."],
              ] as const).map(([key, label, detail]) => (
                <div key={key} className="flex items-start justify-between gap-3 rounded-lg border border-border/60 p-3">
                  <div><p className="text-xs font-medium">{label}</p><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{detail}</p></div>
                  <button type="button" role="switch" aria-checked={workspaceSettings[key]} onClick={() => toggleSetting(key)} className={cn("relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition-colors", workspaceSettings[key] ? "bg-primary" : "bg-muted")}>
                    <span className={cn("absolute top-0.5 size-4 rounded-full bg-white shadow transition-all", workspaceSettings[key] ? "left-4" : "left-0.5")} />
                  </button>
                </div>
              ))}
            </div>
          </Panel>
          <Panel>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Connected tools</p>
            <p className="mt-1 text-[10px] leading-4 text-muted-foreground">These switches drive Ori’s connected-systems panel on the Virtual Classroom and guest tour.</p>
            <div className="mt-3 space-y-2">
              {CONNECTION_KEYS.map((key) => {
                const tool = CONNECTION_META[key];
                const connected = connections[key];
                return (
                  <div key={key} className="flex items-center gap-2 rounded-lg border border-border/60 p-2.5">
                    <div className="min-w-0 flex-1"><p className="text-xs font-medium">{tool.adminLabel}</p><p className="mt-0.5 text-[10px] text-muted-foreground">{tool.adminDetail}</p></div>
                    <Button
                      type="button"
                      size="sm"
                      variant={connected ? "outline" : "default"}
                      aria-pressed={connected}
                      onClick={() => {
                        toggleConnection(key);
                        notify(`${tool.name} ${connected ? "disconnected" : "connected"}${tool.inCopilot ? " · Ori updated" : ""}.`);
                      }}
                    >
                      {connected ? "Disconnect" : "Connect"}
                    </Button>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>
      </div>
      <Panel>
        <div className="flex items-center justify-between gap-2"><div><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Audit log</p><h2 className="mt-1 font-display text-lg font-bold">Recent workspace events.</h2></div><Button type="button" size="sm" variant="ghost" onClick={() => go("activity")}>Open activity <ChevronRight className="size-3.5" /></Button></div>
        <div className="mt-3 space-y-2">
          {activity.slice(0, 5).map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/50 px-3 py-2">
              <div><p className="text-xs font-medium">{item.title}</p><p className="mt-0.5 text-[10px] text-muted-foreground">{item.detail}</p></div>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{item.time}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center gap-3 px-4 sm:px-6">
          <Link to="/" aria-label="Pyxis demo home" className="shrink-0">
            <BrandWordmark compact />
          </Link>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="rounded-full border border-border/80 bg-muted/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              Your company · demo workspace
            </span>
            <span className="rounded-full border border-gold/50 bg-gold/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-gold-ink">
              illustrative data
            </span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button type="button" size="sm" variant="outline" onClick={startGuide} className="hidden sm:inline-flex">
              <Sparkles className="size-3.5" /> Walkthrough
            </Button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotificationsOpen((open) => !open)}
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                className="relative rounded-md border border-border bg-white p-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Bell className="size-4" />
                <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-gold" />
              </button>
              {notificationsOpen ? (
                <div className="absolute right-0 top-11 z-50 w-80 rounded-xl border border-border bg-white p-3 shadow-xl">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-sm font-bold">Notifications</p>
                    <button type="button" onClick={() => setNotificationsOpen(false)} aria-label="Close notifications" className="text-muted-foreground hover:text-foreground"><X className="size-4" /></button>
                  </div>
                  <div className="mt-2 space-y-1">
                    {NOTIFICATIONS.map((notification) => (
                      <button
                        key={notification.id}
                        type="button"
                        onClick={() => go(notification.target)}
                        className="w-full rounded-lg border border-transparent px-2 py-2 text-left transition-colors hover:border-border hover:bg-muted/40"
                      >
                        <p className="text-xs font-medium">{notification.title}</p>
                        <p className="mt-0.5 text-[10px] text-muted-foreground">{notification.detail}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <Avatar initials="LV" className="size-8 text-[10px]" />
              <div className="leading-tight">
                <p className="text-xs font-semibold">Lena Vogt</p>
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground">Admin · Site A</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-1 overflow-x-auto border-t border-border/60 px-3 py-2 lg:hidden">
          {NAV_GROUPS.flatMap((group) => group.items).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs",
                  view === item.id ? "bg-navy text-white" : "text-muted-foreground hover:bg-muted",
                )}
              >
                <Icon className="size-3.5" /> {item.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px]">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 flex-col border-r border-border/70 bg-white lg:flex">
          <div className="border-b border-border/60 px-4 py-4">
            <p className="font-display text-sm font-bold">Your company</p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground">150+ offices · 50+ countries</p>
            <p className="mt-2 text-[10px] leading-4 text-muted-foreground">A complete, open demo of the Pyxis workspace. Every record is illustrative.</p>
          </div>
          <nav className="flex-1 space-y-5 overflow-y-auto px-2 py-4">
            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="px-2 font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground/70">{group.label}</p>
                <div className="mt-1 space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => go(item.id)}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors",
                          view === item.id ? "bg-navy text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                        )}
                      >
                        <Icon className="size-4" /> {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
          <div className="border-t border-border/60 p-3">
            <Button type="button" size="sm" className="w-full" onClick={startGuide}><Sparkles className="size-3.5" /> Start guided walkthrough</Button>
            <Link to="/" className="mt-2 flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[10px] text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-3" /> Back to demo home
            </Link>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {guideStep !== null ? (
            <GuideBar
              step={guideStep}
              total={GUIDE.length}
              title={GUIDE[guideStep].label}
              detail={GUIDE[guideStep].detail}
              onPrevious={previousGuide}
              onNext={nextGuide}
              onExit={() => setGuideStep(null)}
            />
          ) : null}

          {view === "dashboard" ? renderDashboard() : null}
          {view === "people" ? renderPeople() : null}
          {view === "profile" ? renderProfile() : null}
          {view === "learning" ? renderLearning() : null}
          {view === "programs" ? renderPrograms() : null}
          {view === "evidence" ? renderEvidence() : null}
          {view === "activity" ? renderActivity() : null}
          {view === "documents" ? renderDocuments() : null}
          {view === "coach" ? renderCoach() : null}
          {view === "studio" ? renderStudio() : null}
          {view === "classroom" ? renderClassroom() : null}
          {view === "workforce" ? renderWorkforce() : null}
          {view === "admin" ? renderAdmin() : null}
        </main>
      </div>

      {toast ? <Toast message={toast} onClose={() => setToast(null)} /> : null}

      {modal?.kind === "add-learner" ? <AddLearnerModal onClose={() => setModal(null)} onAdd={addLearner} /> : null}
      {modal?.kind === "assign-learning" ? (
        <AssignLearningModal
          learners={learners}
          programs={programs}
          defaultLearnerId={modal.learnerId}
          onClose={() => setModal(null)}
          onAssign={assignLearning}
        />
      ) : null}
      {modal?.kind === "review" ? (
        <ReviewModal
          learner={learners.find((item) => item.id === modal.learnerId) ?? learners[0]}
          onClose={() => setModal(null)}
          onComplete={(note) => completeReview(modal.learnerId, note)}
        />
      ) : null}
      {modal?.kind === "create-program" ? (
        <CreateProgramModal defaultDivision={modal.division} onClose={() => setModal(null)} onCreate={createProgram} />
      ) : null}
      {modal?.kind === "assign-program" ? (
        <AssignProgramModal
          program={programs.find((item) => item.id === modal.programId) ?? programs[0]}
          learners={learners}
          onClose={() => setModal(null)}
          onAssign={(ids) => assignProgram(modal.programId, ids)}
        />
      ) : null}
      {modal?.kind === "invite-member" ? <InviteMemberModal onClose={() => setModal(null)} onInvite={inviteMember} /> : null}

    </div>
  );
}
