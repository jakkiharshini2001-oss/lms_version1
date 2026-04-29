import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  PlayCircle,
  FileText,
  Download,
  ClipboardCheck,
  CheckCircle2,
  GraduationCap,
  Video,
  BookOpen,
  Calendar,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader, SiteFooter } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { courses } from "@/data/courses";

type Resource = { type: "video" | "note" | "pdf" | "assignment"; title: string; meta: string; done?: boolean };
type Unit = { title: string; resources: Resource[] };

const subjectFallback = {
  code: "CS301",
  name: "Data Structures",
  dept: "CSE",
  semester: "Sem 3",
  faculty: "Dr. R. Sharma",
  description:
    "Foundational subject covering arrays, linked lists, stacks, queues, trees, graphs, hashing and complexity analysis with hands-on programming assignments.",
  progress: 62,
};

const subjectMap: Record<string, typeof subjectFallback> = {
  "surface-hardening": {
    code: "MECH-401",
    name: "Surface Hardening Process",
    dept: "MECH",
    semester: "Sem 6",
    faculty: "Prof. K. Ramesh",
    description:
      "A focused mechanical engineering module on modern surface hardening methods, why they matter, and how to apply them safely in industrial components.",
    progress: 28,
  },
};

const units: Unit[] = [
  {
    title: "Unit I — Introduction & Complexity",
    resources: [
      { type: "video",      title: "Lecture 01 · Course overview & complexity", meta: "32 min", done: true },
      { type: "video",      title: "Lecture 02 · Asymptotic notations",          meta: "28 min", done: true },
      { type: "note",       title: "Class notes — Unit I",                       meta: "PDF · 14 pages", done: true },
      { type: "pdf",        title: "Reference: CLRS — Chapter 1 & 2",            meta: "PDF · 42 pages" },
      { type: "assignment", title: "Assignment 1 — Complexity analysis (MCQ)",   meta: "Due 30 Apr · 20 marks" },
    ],
  },
  {
    title: "Unit II — Linear Data Structures",
    resources: [
      { type: "video",      title: "Lecture 03 · Arrays & dynamic arrays", meta: "34 min", done: true },
      { type: "video",      title: "Lecture 04 · Singly linked lists",     meta: "30 min" },
      { type: "video",      title: "Lecture 05 · Stacks & queues",         meta: "36 min" },
      { type: "note",       title: "Class notes — Unit II",                meta: "PDF · 22 pages" },
      { type: "pdf",        title: "Lab manual — Linked list operations",  meta: "PDF · 12 pages" },
      { type: "assignment", title: "Assignment 2 — Implement a stack-based parser", meta: "Due 8 May · 30 marks" },
    ],
  },
  {
    title: "Unit III — Trees & Graphs",
    resources: [
      { type: "video",      title: "Lecture 06 · Binary trees & traversals", meta: "38 min" },
      { type: "video",      title: "Lecture 07 · BSTs and balancing",        meta: "33 min" },
      { type: "note",       title: "Class notes — Unit III",                 meta: "PDF · 26 pages" },
      { type: "assignment", title: "Assignment 3 — BST operations (MCQ + code)", meta: "Due 18 May · 40 marks" },
    ],
  },
  {
    title: "Unit IV — Hashing & Advanced",
    resources: [
      { type: "pdf",        title: "Question bank — Previous year papers",   meta: "PDF · 18 pages" },
      { type: "pdf",        title: "Syllabus copy (regulation R22)",          meta: "PDF · 4 pages" },
    ],
  },
];

const RES_META: Record<Resource["type"], { icon: React.ElementType; label: string; tone: string }> = {
  video:      { icon: PlayCircle,      label: "Recorded lecture", tone: "bg-primary-soft text-primary" },
  note:       { icon: FileText,        label: "Notes",            tone: "bg-accent-soft text-accent" },
  pdf:        { icon: Download,        label: "Download",         tone: "bg-secondary text-foreground" },
  assignment: { icon: ClipboardCheck,  label: "Assignment",       tone: "bg-success-soft text-success" },
};

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const subject = (id && subjectMap[id]) ?? subjectFallback;

  const totals = units.reduce(
    (acc, u) => {
      u.resources.forEach((r) => {
        acc[r.type] = (acc[r.type] || 0) + 1;
      });
      return acc;
    },
    {} as Record<string, number>,
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Subject hero */}
      <section className="border-b border-border bg-gradient-soft">
        <div className="container py-12">
          <Link
            to="/dashboard"
            className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All subjects
          </Link>

          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <Reveal>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
                {subject.code} · {subject.dept} · {subject.semester}
              </p>
              <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
                {subject.name}
              </h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-foreground/75">{subject.description}</p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
                <span className="flex items-center gap-1.5 text-foreground/80">
                  <GraduationCap className="h-4 w-4 text-primary" /> {subject.faculty}
                </span>
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Video className="h-4 w-4" /> {totals.video || 0} lectures
                </span>
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <FileText className="h-4 w-4" /> {(totals.note || 0) + (totals.pdf || 0)} files
                </span>
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <ClipboardCheck className="h-4 w-4" /> {totals.assignment || 0} assignments
                </span>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your progress</p>
                  <span className="font-display text-xl font-extrabold text-primary tabular-nums">{subject.progress}%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-gradient-primary transition-all" style={{ width: `${subject.progress}%` }} />
                </div>
                <Button asChild className="mt-5 w-full rounded-xl bg-primary text-primary-foreground shadow-glow hover:bg-primary-glow">
                  <Link to={`/learn/${id ?? ""}`}>
                    <PlayCircle className="h-4 w-4" /> Resume next lecture
                  </Link>
                </Button>
                <Button variant="outline" className="mt-2 w-full rounded-xl">
                  <Download className="h-4 w-4" /> Download all material
                </Button>
                <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                  {[
                    "Stream all recorded classroom lectures",
                    "Faculty-verified notes & reference PDFs",
                    "Auto-graded MCQ assignments",
                    "Access until end of semester",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2 text-foreground/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="container py-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Module curriculum</h2>
            <p className="text-sm text-muted-foreground">{units.length} units · {Object.values(totals).reduce((a, b) => a + b, 0)} resources</p>
          </div>
          <Link to="/dashboard" className="text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary-glow">
            Open in dashboard →
          </Link>
        </div>

        <div className="space-y-3">
          {units.map((u, i) => (
            <details
              key={u.title}
              open={i === 0}
              className="card-3d group overflow-hidden rounded-2xl border border-border bg-card shadow-card"
            >
              <summary className="flex cursor-pointer items-center justify-between p-5 font-display text-base font-bold">
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-xs font-bold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-foreground">{u.title}</span>
                </span>
                <span className="flex items-center gap-3">
                  <span className="text-xs font-medium text-muted-foreground">{u.resources.length} items</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-spring group-open:rotate-90" />
                </span>
              </summary>
              <ul className="divide-y divide-border border-t border-border">
                {u.resources.map((r) => {
                  const meta = RES_META[r.type];
                  return (
                    <li key={r.title} className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm transition-base hover:bg-primary-soft/40">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${meta.tone}`}>
                          <meta.icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-foreground">{r.title}</p>
                          <p className="text-xs text-muted-foreground">
                            <span className="font-semibold uppercase tracking-wider">{meta.label}</span> · {r.meta}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {r.done && <CheckCircle2 className="h-4 w-4 text-success" />}
                        <Button size="sm" variant="ghost" className="rounded-lg text-primary hover:bg-primary-soft">
                          {r.type === "video" ? "Watch" : r.type === "assignment" ? "Open" : "Download"}
                        </Button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </details>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: BookOpen, label: "Syllabus", desc: "Official R22 regulation syllabus." },
            { icon: Calendar, label: "Academic Calendar", desc: "Class schedule & exam dates." },
            { icon: Download, label: "Question Bank", desc: "Previous year question papers." },
          ].map((c) => (
            <div key={c.label} className="card-3d rounded-2xl border border-border bg-card p-5 shadow-card">
              <c.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
              <p className="mt-3 font-display text-base font-bold">{c.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default CourseDetail;
