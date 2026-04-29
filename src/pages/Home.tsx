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

      {/* Departments grid — id="departments" enables smooth scroll from header nav */}
      <section id="departments" className="bg-secondary/40 py-16">
        <div className="container">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 inline-block rounded-full bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              Academic Departments
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Twelve Departments. One portal.</h2>
            <p className="mt-3 text-muted-foreground">
              Browse a department to view its semester-wise subject modules, faculty members and learning material.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((d, i) => (
              <Reveal key={d.code} delay={i * 35}>
                <div className="card-3d group flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-5 shadow-card">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-primary font-display text-[11px] font-bold text-primary-foreground shadow-glow">
                      {d.code}
                    </span>
                    <div>
                      <p className="font-display text-[15px] font-semibold leading-tight text-foreground">{d.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{d.subjects} subject modules</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SECTION 1: Digital Classrooms */}
      <section className="container py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-16 text-center">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
              <Sparkles className="h-3 w-3" /> ACADEMIC EXCELLENCE
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              A structured <span className="text-blue-600">learning environment</span> for every semester
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              Navigate through your academic journey with organized subject modules, digital libraries, and seamless communication with faculty members.
            </p>
          </Reveal>

          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            {/* Left side - Illustration Card */}
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700 p-8 shadow-2xl lg:p-10">
                {/* Completion badge */}
                <div className="absolute top-6 left-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm px-3 py-1.5 text-[11px] font-bold text-white">
                    <CheckCircle2 className="h-3 w-3" />
                    100% Syllabus Coverage
                  </span>
                </div>

                {/* Illustration */}
                <div className="relative mx-auto aspect-[4/3] max-w-lg">
                  {/* Laptop mockup with content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* Laptop base */}
                    <div className="relative w-full">
                      {/* Screen bezel */}
                      <div className="relative mx-auto w-[90%] overflow-hidden rounded-t-2xl border-4 border-gray-800 bg-white shadow-2xl">
                        {/* Screen content - Meeting interface */}
                        <div className="aspect-[16/10] bg-gradient-to-br from-blue-50 to-purple-50 p-4">
                          {/* Video chat bubbles */}
                          <div className="mb-3 flex gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-400">
                              <MessageSquare className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-400">
                              <div className="h-3 w-3 rounded-full bg-white" />
                            </div>
                          </div>

                          {/* Main content area - person presenting */}
                          <div className="relative rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 p-6">
                            {/* Presenter silhouette */}
                            <div className="flex items-end gap-3">
                              {/* Person sitting */}
                              <div className="flex flex-col items-center">
                                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-orange-400 to-red-500" />
                                <div className="mt-2 h-16 w-10 rounded-t-full bg-blue-600" />
                              </div>

                              {/* Presentation board */}
                              <div className="flex-1 space-y-2 rounded-xl bg-white p-4 shadow-md">
                                <div className="flex items-center gap-2">
                                  <div className="h-2 w-2 rounded-full bg-yellow-400" />
                                  <div className="h-2 w-2 rounded-full bg-blue-400" />
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="h-8 rounded bg-orange-100" />
                                  <div className="h-8 rounded bg-yellow-100" />
                                </div>
                                <div className="h-1.5 w-3/4 rounded bg-gray-200" />
                                <div className="h-1.5 w-1/2 rounded bg-gray-200" />
                              </div>

                              {/* Person standing */}
                              <div className="flex flex-col items-center">
                                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-900 to-slate-800" />
                                <div className="mt-2 h-20 w-10 rounded-t-full bg-slate-700" />
                              </div>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -top-2 -right-2 h-6 w-6 rounded-lg bg-red-400 opacity-60" />
                            <div className="absolute top-8 -left-2 h-4 w-4 rounded bg-yellow-300 opacity-60" />
                            <div className="absolute bottom-4 right-8 h-5 w-5 rotate-45 rounded bg-orange-400 opacity-60" />
                          </div>

                          {/* Progress dots */}
                          <div className="mt-3 flex justify-center gap-1.5">
                            {[...Array(5)].map((_, i) => (
                              <div
                                key={i}
                                className={`h-1.5 w-1.5 rounded-full ${i === 2 ? "w-6 bg-purple-600" : "bg-purple-300"
                                  }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Laptop keyboard */}
                      <div className="mx-auto h-3 w-[95%] rounded-b-xl bg-gradient-to-b from-gray-700 to-gray-800 shadow-md" />
                      <div className="mx-auto h-1 w-[80%] bg-gray-600" />
                    </div>

                    {/* Decorative floating elements */}
                    <div className="absolute top-0 left-0 h-10 w-10">
                      <div className="h-full w-full animate-bounce rounded-lg bg-yellow-300/40" style={{ animationDuration: "3s" }} />
                    </div>
                    <div className="absolute bottom-8 right-0 h-8 w-8">
                      <div className="h-full w-full animate-bounce rounded-full bg-green-300/40" style={{ animationDuration: "2.5s", animationDelay: "0.5s" }} />
                    </div>
                  </div>
                </div>

                {/* Bottom label */}
                <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-white/10 backdrop-blur-sm px-4 py-3">
                  <span className="text-sm font-bold text-white">Interactive Digital Classrooms</span>
                  <ArrowRight className="h-4 w-4 text-white" />
                </div>
              </div>
            </Reveal>

            {/* Right side - Content */}
            <Reveal delay={120}>
              <div>
                <p className="mb-4 inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-600">
                  Semester Modules
                </p>
                <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                  Interactive Digital Classrooms
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                  Access recorded lectures, live sessions, and comprehensive study materials organized by your department and semester. Stay connected with your faculty and peers.
                </p>

                {/* User stats */}
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="h-8 w-8 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-purple-500"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Trusted by <span className="font-bold text-foreground">4,000+ students</span> and 200+ faculty members
                  </p>
                </div>

                {/* CTA Button */}
                <Button asChild className="mt-8 rounded-xl bg-blue-600 px-6 font-bold hover:bg-blue-700">
                  <Link to="/courses">
                    Explore Departments <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: Landing Pages That Convert */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="container">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              {/* Left side - Content */}
              <Reveal>
                <div>
                  <p className="mb-4 inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-600">
                    Marketing Tools
                  </p>
                  <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                    Landing pages that convert
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                    Spin up branded course pages with built-in SEO, testimonials, and one-click checkout. No designer required.
                  </p>

                  {/* User stats */}
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="h-8 w-8 rounded-full border-2 border-white bg-gradient-to-br from-green-400 to-blue-500"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Loved by <span className="font-bold text-foreground">2,400+ creators</span> using this feature this month
                    </p>
                  </div>

                  {/* CTA Button */}
                  <Button asChild className="mt-8 rounded-xl bg-blue-600 px-6 font-bold hover:bg-blue-700">
                    <Link to="/courses">
                      Create Landing Page <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Reveal>

              {/* Right side - Photo Card */}
              <Reveal delay={120}>
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  {/* JEE Users badge */}
                  <div className="absolute top-6 right-6 z-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1.5 text-[11px] font-bold text-slate-900 shadow-lg">
                      <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                      JEE 2026 users
                    </span>
                  </div>

                  {/* Team photo */}
                  <div className="relative aspect-[4/3]">
                    <img
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
                      alt="Students collaborating on laptop"
                      className="h-full w-full object-cover"
                    />

                    {/* Gradient overlay at bottom */}
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/60 to-transparent" />

                    {/* Bottom label */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex items-center justify-between rounded-2xl bg-white/10 backdrop-blur-md px-5 py-3.5 shadow-xl">
                        <span className="font-display text-sm font-bold text-white">Landing pages that convert</span>
                        <ArrowRight className="h-4 w-4 text-white" />
                      </div>
                    </div>

                    {/* Decorative plant in corner */}
                    <div className="absolute bottom-0 right-0 h-24 w-24">
                      <div className="h-full w-full bg-gradient-to-tl from-green-600/20 to-transparent" />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Built for educators & students */}
      <section className="container py-16">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Built for educators &amp; <span className="text-primary">students</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            A dedicated workspace for faculty to publish content, and a focused learning experience for students.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Faculty card — photo background */}
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl min-h-[480px] flex flex-col justify-end shadow-elevated">
              {/* Background image */}
              <img
                src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=800&q=80"
                alt="Faculty"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Blue tint overlay */}
              <div className="absolute inset-0 bg-blue-700/60" />
              {/* Top badge */}
              <div className="absolute top-5 left-5 z-10">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  <ScrollText className="h-3 w-3" /> Faculty Portal
                </span>
              </div>
              {/* Content */}
              <div className="relative z-10 p-8 text-white">
                <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                  Upload, manage &amp; teach
                </h3>
                <p className="mt-2 text-sm text-white/80 max-w-sm leading-relaxed">
                  A full dashboard to publish lectures, upload notes, set MCQs and monitor student progress.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {[
                    "Drag-and-drop video & material uploads",
                    "Subject builder with units, lessons & MCQs",
                    "Enrollment, submissions & performance analytics",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-white/90">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <circle cx="5" cy="5" r="4" stroke="white" strokeWidth="1.2" />
                          <path d="M3 5.5l1.5 1.5L7 3.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-7 rounded-xl bg-white text-primary hover:bg-white/90 font-bold px-6">
                  <Link to="/login/faculty">Faculty Login <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Student card — photo background */}
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl min-h-[480px] flex flex-col justify-end shadow-elevated">
              {/* Background image */}
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
                alt="Student"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Dark tint overlay */}
              <div className="absolute inset-0 bg-slate-900/60" />
              {/* Top badges */}
              <div className="absolute top-5 left-5 right-5 z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  <GraduationCap className="h-3 w-3" /> Student Portal
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500 px-3 py-1.5 text-[11px] font-bold text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                  4,000+ learning now
                </span>
              </div>
              {/* Content */}
              <div className="relative z-10 p-8 text-white">
                <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                  Learn at your own pace
                </h3>
                <p className="mt-2 text-sm text-white/80 max-w-sm leading-relaxed">
                  Watch lectures, read notes and submit assignments on any device, and track your progress beautifully.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {[
                    "Access all lectures, notes & question banks",
                    "Resume lessons across web and mobile",
                    "Track semester-wise assignment completion",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-white/90">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500/30 text-green-400">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5.5l2 2 4-4" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-7 rounded-xl bg-white text-slate-900 hover:bg-white/90 font-bold px-6">
                  <Link to="/signup">Register as Student <ArrowRight className="h-4 w-4" /></Link>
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

// Import missing icon
import { CheckCircle2, MessageSquare } from "lucide-react";

export default Home;