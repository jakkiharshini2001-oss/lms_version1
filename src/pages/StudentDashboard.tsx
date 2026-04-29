import { Link, useOutletContext } from "react-router-dom";
import {
  BookOpen,
  Clock,
  Award,
  Flame,
  ArrowRight,
  PlayCircle,
  FileText,
  ClipboardCheck,
  Calendar,
  Megaphone,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const stats = [
  { label: "Active subjects",     value: "6",  icon: BookOpen,        bg: "bg-primary-soft", color: "text-primary" },
  { label: "Hours this week",     value: "12h", icon: Clock,          bg: "bg-success-soft", color: "text-success" },
  { label: "Completed assignments", value: "9", icon: ClipboardCheck, bg: "bg-warning-soft", color: "text-warning" },
  { label: "Day streak",          value: "8",  icon: Flame,           bg: "bg-accent-soft",  color: "text-accent" },
];

const subjects = [
  { id: "cs301", code: "CS301", name: "Data Structures",      faculty: "Dr. R. Sharma", lectures: 24, progress: 72, next: "Lec 09 · Stacks", semester: "2-1", department: "CSE" },
  { id: "cs302", code: "CS302", name: "Discrete Mathematics", faculty: "Prof. K. Iyer", lectures: 22, progress: 58, next: "Lec 07 · Graphs", semester: "2-1", department: "CSE" },
  { id: "cs303", code: "CS303", name: "Digital Logic Design", faculty: "Dr. M. Reddy",  lectures: 20, progress: 41, next: "Lec 06 · K-Maps", semester: "2-1", department: "CSE" },
  { id: "cs101", code: "CS101", name: "Programming in C",     faculty: "Prof. A. Kumar", lectures: 30, progress: 100, next: "Completed", semester: "1st Year", department: "CSE" },
  { id: "cs401", code: "CS401", name: "Machine Learning",     faculty: "Dr. S. Singh",  lectures: 15, progress: 12, next: "Lec 03 · Regression", semester: "4-1", department: "CSE" },
  { id: "ec301", code: "EC301", name: "Signals & Systems",    faculty: "Dr. V. Menon", lectures: 22, progress: 30, next: "Lec 05 · Fourier", semester: "2-1", department: "ECE" },
  { id: "ee301", code: "EE301", name: "Electrical Machines",  faculty: "Dr. H. Joshi", lectures: 24, progress: 10, next: "Lec 02 · Transformers", semester: "2-1", department: "EEE" },
  { id: "me301", code: "ME301", name: "Surface Hardening Processes",       faculty: "Dr. N. Singh", lectures: 20, progress: 45, next: "Lec 10 · Entropy", semester: "2-1", department: "MECH" },
];

const upcoming = [
  { tag: "Assignment", title: "DS — BST operations (MCQ + code)", date: "Due 18 May", tone: "bg-success-soft text-success" },
  { tag: "Lecture",    title: "DBMS — Normalisation Unit-III",    date: "Tomorrow · 10:00 AM", tone: "bg-primary-soft text-primary" },
  { tag: "Exam",       title: "Mid-semester · Discrete Math",     date: "05 May · 02:00 PM", tone: "bg-accent-soft text-accent" },
];

const announcements = [
  { date: "28 Apr", text: "End-term exams begin from 12 May. See academic calendar." },
  { date: "22 Apr", text: "Unit-IV notes for Operating Systems uploaded." },
  { date: "15 Apr", text: "Workshop on Sustainable Mining — open registrations." },
];

const StudentDashboard = () => {
  const { user } = useAuth();
  const context = useOutletContext<{ semesterFilter?: string }>();
  const semesterFilter = context?.semesterFilter || "All";

  const filteredSubjects = subjects.filter(s => {
    const semMatch = semesterFilter === "All" || s.semester === semesterFilter;
    const deptMatch = user?.department ? s.department === user.department : true;
    return semMatch && deptMatch;
  });

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Student Portal</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-foreground">
            Welcome back, {user?.name?.split(" ")[0] ?? "Student"}.
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here's an overview of your subject modules for this semester.
          </p>
        </div>
        <Button asChild className="rounded-xl bg-primary text-primary-foreground shadow-glow hover:bg-primary-glow">
          <Link to="/courses">
            Browse all subjects <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card-3d rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.bg}`}>
              <s.icon className={`h-5 w-5 ${s.color}`} />
            </div>
            <p className="mt-4 font-display text-2xl font-extrabold text-foreground">{s.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Continue learning */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold">Continue your subjects</h2>
            <p className="text-sm text-muted-foreground">Pick up where you left off.</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/courses">All subjects <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="grid gap-3">
          {filteredSubjects.length > 0 ? (
            filteredSubjects.map((c) => (
            <div
              key={c.id}
              className="card-3d flex flex-col gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-primary font-mono text-xs font-bold text-primary-foreground">
                {c.code}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-base font-bold text-foreground">{c.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{c.faculty} · {c.lectures} lectures · Next: {c.next}</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full bg-gradient-primary" style={{ width: `${c.progress}%` }} />
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-muted-foreground">{c.progress}%</span>
                </div>
              </div>
              <Button asChild size="sm" variant="outline" className="rounded-lg">
                <Link to={`/courses/${c.id}`}>
                  <PlayCircle className="h-4 w-4" /> Resume
                </Link>
              </Button>
            </div>
          ))) : (
            <div className="py-8 text-center border border-dashed border-border rounded-xl">
              <p className="text-sm font-medium text-muted-foreground">No subjects found for {semesterFilter}.</p>
            </div>
          )}
        </div>
      </div>

      {/* Two-column: Upcoming + Notices */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card lg:col-span-2">
          <div className="mb-5 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <h2 className="font-display text-lg font-bold">Upcoming</h2>
          </div>
          <ul className="space-y-3">
            {upcoming.map((u) => (
              <li key={u.title} className="flex items-center gap-3 rounded-xl border border-border p-3.5 transition-base hover:bg-primary-soft/50">
                <span className={`rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${u.tone}`}>
                  {u.tag}
                </span>
                <p className="flex-1 truncate text-sm font-medium text-foreground">{u.title}</p>
                <p className="text-xs font-semibold text-muted-foreground">{u.date}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <div className="flex items-center gap-2 border-b border-border bg-primary px-5 py-3.5 text-primary-foreground">
            <Megaphone className="h-4 w-4 text-accent" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wider">Notices</h3>
          </div>
          <ul className="divide-y divide-border">
            {announcements.map((a, i) => (
              <li key={i} className="px-5 py-3.5 text-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-primary">{a.date}</p>
                <p className="mt-1 text-foreground/85">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Quick access */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Video,           label: "Recorded classes" },
          { icon: FileText,        label: "Notes & PDFs" },
          { icon: ClipboardCheck,  label: "Assignments" },
          { icon: Award,           label: "Results" },
        ].map((q) => (
          <button
            key={q.label}
            className="card-3d flex items-center gap-3 rounded-2xl border border-border bg-card p-5 text-left shadow-card hover:border-primary/40"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <q.icon className="h-5 w-5" />
            </span>
            <span className="font-display text-sm font-semibold text-foreground">{q.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
