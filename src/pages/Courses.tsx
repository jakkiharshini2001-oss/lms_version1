import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  BookOpen,
  Video,
  FileText,
  ClipboardCheck,
  Download,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SiteHeader, SiteFooter } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";

const departments = [
  "All", "CSE", "ECE", "EEE", "MECH", "CIVIL", "BME", "MINING", "CHEM", "PHY", "MATH", "ENG", "PED",
];
const semesters = ["All", "Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6", "Sem 7", "Sem 8"];

type Subject = {
  id: string;
  code: string;
  name: string;
  dept: string;
  semester: string;
  faculty: string;
  lectures: number;
  notes: number;
  assignments: number;
  materials: number;
};

const subjects: Subject[] = [
  { id: "cs301", code: "CS301", name: "Data Structures",        dept: "CSE", semester: "Sem 3", faculty: "Dr. R. Sharma",  lectures: 24, notes: 12, assignments: 4, materials: 8 },
  { id: "cs302", code: "CS302", name: "Discrete Mathematics",   dept: "CSE", semester: "Sem 3", faculty: "Prof. K. Iyer",   lectures: 22, notes: 10, assignments: 3, materials: 6 },
  { id: "cs303", code: "CS303", name: "Digital Logic Design",   dept: "CSE", semester: "Sem 3", faculty: "Dr. M. Reddy",    lectures: 20, notes: 11, assignments: 4, materials: 5 },
  { id: "cs401", code: "CS401", name: "Operating Systems",      dept: "CSE", semester: "Sem 4", faculty: "Dr. S. Verma",    lectures: 26, notes: 14, assignments: 5, materials: 9 },
  { id: "cs402", code: "CS402", name: "Database Systems",       dept: "CSE", semester: "Sem 4", faculty: "Dr. A. Khan",     lectures: 24, notes: 12, assignments: 4, materials: 7 },
  { id: "cs501", code: "CS501", name: "Computer Networks",      dept: "CSE", semester: "Sem 5", faculty: "Dr. P. Rao",      lectures: 22, notes: 11, assignments: 3, materials: 6 },
  { id: "ec301", code: "EC301", name: "Signals & Systems",      dept: "ECE", semester: "Sem 3", faculty: "Dr. V. Menon",    lectures: 22, notes: 10, assignments: 4, materials: 6 },
  { id: "ec401", code: "EC401", name: "Analog Communication",   dept: "ECE", semester: "Sem 4", faculty: "Prof. J. Kapoor", lectures: 24, notes: 11, assignments: 4, materials: 7 },
  { id: "me301", code: "ME301", name: "Thermodynamics",         dept: "MECH", semester: "Sem 3", faculty: "Dr. N. Singh",   lectures: 20, notes: 10, assignments: 3, materials: 5 },
  { id: "ce301", code: "CE301", name: "Strength of Materials",  dept: "CIVIL", semester: "Sem 3", faculty: "Dr. T. Gupta",  lectures: 22, notes: 11, assignments: 3, materials: 6 },
  { id: "ee301", code: "EE301", name: "Electrical Machines I",  dept: "EEE", semester: "Sem 3", faculty: "Dr. H. Joshi",    lectures: 24, notes: 12, assignments: 4, materials: 7 },
  { id: "ma201", code: "MA201", name: "Engineering Mathematics II", dept: "MATH", semester: "Sem 2", faculty: "Prof. L. Banerjee", lectures: 20, notes: 14, assignments: 4, materials: 4 },
];

const Courses = () => {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [sem, setSem] = useState("All");

  const filtered = useMemo(() => {
    return subjects.filter((s) => {
      const q = query.toLowerCase();
      const mq = !q || s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q) || s.faculty.toLowerCase().includes(q);
      const md = dept === "All" || s.dept === dept;
      const ms = sem === "All" || s.semester === sem;
      return mq && md && ms;
    });
  }, [query, dept, sem]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="border-b border-border bg-gradient-soft">
        <div className="container py-14">
          <Reveal>
            <span className="mb-3 inline-block rounded-full bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              Subject Catalogue
            </span>
            <h1 className="max-w-2xl font-display text-4xl font-extrabold text-foreground sm:text-5xl">
              Semester-wise subject modules
            </h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Filter by department and semester to find the subject module you need. Each module bundles recorded lectures, notes, assignments and downloadable material.
            </p>
          </Reveal>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="relative min-w-[280px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by subject, code, or faculty…"
                className="h-11 rounded-xl border-border bg-card pl-10"
              />
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap gap-2">
              {departments.map((c) => (
                <button
                  key={c}
                  onClick={() => setDept(c)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-base ${
                    dept === c
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {semesters.map((s) => (
                <button
                  key={s}
                  onClick={() => setSem(s)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-base ${
                    sem === s
                      ? "bg-accent text-accent-foreground shadow-sm"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {subjects.length} subjects
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center">
            <p className="font-display text-lg font-semibold">No subjects match your filters</p>
            <p className="mt-1 text-sm text-muted-foreground">Try clearing the search or changing department/semester.</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s, i) => (
              <Reveal key={s.id} delay={i * 40}>
                <Link
                  to={`/courses/${s.id}`}
                  className="card-3d group block overflow-hidden rounded-2xl border border-border bg-card shadow-card"
                >
                  <div className="relative h-2 bg-gradient-primary" />
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent">{s.code}</p>
                        <h3 className="mt-1 font-display text-lg font-bold leading-tight text-foreground">{s.name}</h3>
                      </div>
                      <span className="shrink-0 rounded-full bg-primary-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                        {s.semester}
                      </span>
                    </div>
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <GraduationCap className="h-3.5 w-3.5" /> {s.faculty} · {s.dept}
                    </p>

                    <div className="mt-5 grid grid-cols-4 gap-2 border-t border-border pt-4 text-center">
                      <Stat icon={Video}          label="Videos"  value={s.lectures} />
                      <Stat icon={FileText}       label="Notes"   value={s.notes} />
                      <Stat icon={ClipboardCheck} label="Tasks"   value={s.assignments} />
                      <Stat icon={Download}       label="Files"   value={s.materials} />
                    </div>

                    <Button
                      variant="ghost"
                      className="mt-5 h-9 w-full justify-between rounded-lg border border-border text-sm font-semibold text-primary hover:bg-primary-soft"
                    >
                      Open module <ChevronRight className="h-4 w-4 transition-spring group-hover:translate-x-1" />
                    </Button>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <SiteFooter />
    </div>
  );
};

const Stat = ({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: number }) => (
  <div>
    <Icon className="mx-auto h-4 w-4 text-primary/70" />
    <p className="mt-1 font-display text-sm font-extrabold tabular-nums text-foreground">{value}</p>
    <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
  </div>
);

export default Courses;
