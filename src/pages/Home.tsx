import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Users,
  GraduationCap,
  Library,
  ScrollText,
  Building2,
  CalendarDays,
  Megaphone,
  ChevronRight,
  PlayCircle,
  FileText,
  Download,
  ClipboardCheck,
  Video,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader, SiteFooter } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import ouCampus from "@/assets/ou-campus.png";
import ouLogo from "@/assets/Eng_college_log 1 (2).png";

const departments = [
  { code: "CSE", name: "Computer Science & Engineering", subjects: 42 },
  { code: "ECE", name: "Electronics & Communication", subjects: 38 },
  { code: "EEE", name: "Electrical Engineering", subjects: 36 },
  { code: "MECH", name: "Mechanical Engineering", subjects: 40 },
  { code: "CIVIL", name: "Civil Engineering", subjects: 38 },
  { code: "BME", name: "Biomedical Engineering", subjects: 32 },
  { code: "MINING", name: "Mining Engineering", subjects: 34 },
  { code: "CHEM", name: "Chemistry", subjects: 24 },
  { code: "PHY", name: "Physics", subjects: 22 },
  { code: "MATH", name: "Mathematics", subjects: 26 },
  { code: "ENG", name: "English", subjects: 18 },
  { code: "PED", name: "Physical Education", subjects: 12 },
];

const stats = [
  { label: "Years of Legacy", value: "100+", icon: Building2 },
  { label: "Departments", value: "12", icon: Library },
  { label: "Faculty Members", value: "200+", icon: GraduationCap },
  { label: "Active Students", value: "4,000+", icon: Users },
];

const announcements = [
  { date: "28 Apr", tag: "Academic", text: "Even semester end-term examinations begin from 12th May 2026." },
  { date: "22 Apr", tag: "Notice", text: "Faculty: upload Unit-IV lecture material before 5th May." },
  { date: "15 Apr", tag: "Workshop", text: "National workshop on Sustainable Mining Practices — register now." },
  { date: "08 Apr", tag: "Result", text: "B.E. III year supplementary results published on the portal." },
];

const portalFeatures = [
  { icon: Video, title: "Recorded Lectures", desc: "Stream and revisit classroom lectures anytime, organised semester-wise." },
  { icon: FileText, title: "Notes & PDFs", desc: "Faculty-curated study material, unit-wise notes and reference texts." },
  { icon: ClipboardCheck, title: "Assignments", desc: "Submit, track and review assignments with auto-evaluated MCQs." },
  { icon: Download, title: "Downloadable Material", desc: "Question banks, lab manuals, syllabus copies and previous papers." },
];

const sampleSemester = [
  { code: "CS301", name: "Data Structures", lectures: 24, notes: 12, assignments: 4, progress: 72 },
  { code: "CS302", name: "Discrete Mathematics", lectures: 22, notes: 10, assignments: 3, progress: 58 },
  { code: "CS303", name: "Digital Logic Design", lectures: 20, notes: 11, assignments: 4, progress: 41 },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* HERO — full-width heritage campus image, government-portal style */}
      <section className="relative overflow-hidden">
        <div className="relative h-[520px] w-full sm:h-[600px] lg:h-[680px]">
          <img
            src={ouCampus}
            alt="University College of Engineering, Osmania University — heritage campus"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Subtle darken for title legibility at the bottom only */}
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent" />

          {/* Top crest overlay (sits above the building) */}
          <div className="container relative z-10 flex flex-col items-center pt-8 text-center sm:pt-10">
            <Reveal>
              <img
                src={ouLogo}
                alt="OU College of Engineering crest"
                className="mx-auto h-24 w-24 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)] sm:h-28 sm:w-28 lg:h-32 lg:w-32"
              />
              <p className="mt-3 font-display text-[11px] font-bold uppercase tracking-[0.3em] text-primary drop-shadow-sm sm:text-xs">
                Osmania University · Estd. 1917 · NAAC A+
              </p>
            </Reveal>
          </div>

          {/* Bottom title overlay */}
          <div className="container absolute inset-x-0 bottom-0 z-10 flex flex-col items-center pb-12 text-center">
            <Reveal>
              <h1 className="font-display text-3xl font-extrabold leading-tight text-primary-foreground drop-shadow-md sm:text-4xl lg:text-5xl">
                University College of Engineering
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                Official Academic Portal — lectures, notes, assignments and downloadable materials organised by department and semester.
              </p>
              <p className="mt-6 font-display text-xl font-bold text-primary-foreground drop-shadow-md sm:text-2xl lg:text-3xl">
                Welcome to Learning Management System
              </p>
              <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-primary-foreground/80">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>Powered by structured semester-wise modules · 12 departments online</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-border bg-card">
        <div className="container grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="group bg-card p-7 text-center transition-base hover:bg-primary-soft">
              <s.icon className="mx-auto mb-3 h-7 w-7 text-primary transition-spring group-hover:scale-110" strokeWidth={1.5} />
              <p className="font-display text-3xl font-extrabold text-primary">{s.value}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Announcements + welcome */}
      <section className="container py-16">
        <div className="grid gap-8 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              <TrendingUp className="h-3 w-3" /> Academic Year 2025–26
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              A focused workspace built for every department.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-foreground/75">
              Every department maintains its own digital classroom — semester-wise subject pages with recorded lectures, faculty notes, assignments and downloadable reference material. No commerce, no distractions — just structured academics.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {portalFeatures.map((f, i) => (
                <Reveal key={f.title} delay={i * 80}>
                  <div className="card-3d group flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary transition-spring group-hover:bg-primary group-hover:text-primary-foreground">
                      <f.icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-foreground">{f.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* Notice board */}
          <Reveal delay={120}>
            <div className="card-3d overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <div className="flex items-center gap-2 border-b border-border bg-primary px-5 py-3.5 text-primary-foreground">
                <Megaphone className="h-4 w-4 text-accent" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider">Notice Board</h3>
                <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-foreground">{announcements.length}</span>
              </div>
              <ul className="divide-y divide-border">
                {announcements.map((a, i) => (
                  <li key={i} className="flex gap-3 px-5 py-4 text-sm transition-base hover:bg-primary-soft/60">
                    <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-secondary px-2 py-1.5 font-display text-[10px] font-bold leading-tight text-primary">
                      <CalendarDays className="mb-0.5 h-3 w-3" />
                      <span>{a.date}</span>
                    </div>
                    <div className="flex-1">
                      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-accent">
                        {a.tag}
                      </span>
                      <p className="mt-1.5 leading-snug text-foreground/85">{a.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border px-5 py-3 text-right">
                <Link to="/dashboard" className="text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary-glow">
                  View all notices →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Departments grid */}
      <section className="bg-secondary/40 py-16">
        <div className="container">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 inline-block rounded-full bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              Academic Departments
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Twelve disciplines. One portal.</h2>
            <p className="mt-3 text-muted-foreground">
              Browse a department to view its semester-wise subject modules, faculty members and learning material.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((d, i) => (
              <Reveal key={d.code} delay={i * 35}>
                <Link
                  to="/courses"
                  className="card-3d group flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-5 shadow-card"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-primary font-display text-[11px] font-bold text-primary-foreground shadow-glow">
                      {d.code}
                    </span>
                    <div>
                      <p className="font-display text-[15px] font-semibold leading-tight text-foreground">{d.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{d.subjects} subject modules</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-spring group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Two-column portal CTA */}
      <section className="container py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card-3d relative overflow-hidden rounded-3xl bg-gradient-primary p-10 text-primary-foreground shadow-elevated">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-accent/20 blur-2xl" />
              <div className="relative">
                <GraduationCap className="mb-5 h-10 w-10 text-accent" strokeWidth={1.5} />
                <h3 className="font-display text-2xl font-bold">For Students</h3>
                <p className="mt-3 max-w-md text-sm text-primary-foreground/85">
                  Register with your department and semester. Access lectures, notes, MCQ assignments and downloadable material — all mapped to your branch.
                </p>
                <Button asChild className="mt-6 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link to="/signup">Register as Student <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card-3d relative overflow-hidden rounded-3xl border border-border bg-card p-10 shadow-card">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-primary/5 blur-2xl" />
              <div className="relative">
                <ScrollText className="mb-5 h-10 w-10 text-primary" strokeWidth={1.5} />
                <h3 className="font-display text-2xl font-bold text-foreground">For Faculty</h3>
                <p className="mt-3 max-w-md text-sm text-muted-foreground">
                  Upload lecture videos, notes, MCQs and master keys. Track enrollment, submissions and learner performance from a single dashboard.
                </p>
                <Button asChild className="mt-6 rounded-xl bg-primary text-primary-foreground hover:bg-primary-glow">
                  <Link to="/login">Faculty Login <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Home;
