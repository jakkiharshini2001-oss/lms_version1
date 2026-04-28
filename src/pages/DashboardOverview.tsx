import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Plus,
  TrendingUp,
  Users,
  DollarSign,
  PlayCircle,
  X,
  BookOpen,
  FileText,
  HelpCircle,
  ClipboardList,
  GitBranch,
  Sparkles,
  ArrowRight,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/data/courses";
import { useAuth } from "@/context/AuthContext";

const stats = [
  { label: "Total Revenue", value: "$48,290", change: "+12.4%", icon: DollarSign, color: "text-success", bg: "bg-success-soft" },
  { label: "Active Students", value: "8,432", change: "+8.1%", icon: Users, color: "text-primary", bg: "bg-primary-soft" },
  { label: "Course Views", value: "124,591", change: "+24.8%", icon: PlayCircle, color: "text-warning", bg: "bg-warning-soft" },
  { label: "Completion Rate", value: "78.2%", change: "+3.2%", icon: TrendingUp, color: "text-[hsl(340_75%_55%)]", bg: "bg-[hsl(340_85%_96%)]" },
];

const contentTypes = [
  { id: "course", title: "Course", desc: "Create and publish educational content for learners.", icon: BookOpen, color: "bg-success-soft text-success", ai: false },
  { id: "page", title: "Page", desc: "Create a standalone page containing educational content.", icon: FileText, color: "bg-primary-soft text-primary", ai: true },
  { id: "quiz", title: "Quiz", desc: "Create an assessment to evaluate learner understanding.", icon: HelpCircle, color: "bg-[hsl(265_90%_96%)] text-[hsl(265_75%_55%)]", ai: true },
  { id: "assignment", title: "Assignment", desc: "Create assignments for learners to complete by a deadline.", icon: ClipboardList, color: "bg-warning-soft text-warning", ai: false },
  { id: "path", title: "Learning path", desc: "Create a structured, sequenced journey for learners to follow.", icon: GitBranch, color: "bg-primary-soft text-primary", ai: false },
  { id: "wiki", title: "Wiki", desc: "Create a knowledge base where information lives next to the course.", icon: BookOpen, color: "bg-[hsl(340_85%_96%)] text-[hsl(340_75%_55%)]", ai: false },
];

const DashboardOverview = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("course");
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold">
            Welcome back, {user?.name?.split(" ")[0] ?? "Educator"} 👋
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here's what's happening with your courses today.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to="/dashboard/upload">
              <Upload className="h-4 w-4" />
              Upload Course
            </Link>
          </Button>
          <Button variant="hero" onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Content
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.bg}`}>
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </div>
              <span className="rounded-md bg-success-soft px-2 py-0.5 text-[11px] font-semibold text-success">
                {s.change}
              </span>
            </div>
            <p className="mt-4 font-display text-2xl font-extrabold">{s.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Courses */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold">My Courses</h2>
            <p className="text-sm text-muted-foreground">Manage and track your published lectures.</p>
          </div>
          <div className="flex items-center gap-2">
            <select className="h-10 rounded-lg border border-border bg-background px-3 text-sm font-medium">
              <option>Sort by Latest</option>
              <option>Most Popular</option>
              <option>Highest Rated</option>
            </select>
            <select className="h-10 rounded-lg border border-border bg-background px-3 text-sm font-medium">
              <option>All Category</option>
              <option>Development</option>
              <option>Design</option>
              <option>Marketing</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {courses.slice(0, 6).map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card lg:col-span-2">
          <h3 className="mb-4 font-display text-lg font-bold">Recent enrollments</h3>
          <ul className="divide-y divide-border">
            {[
              { n: "Joeddy Moody", c: "Complete Blender Creator", t: "2 minutes ago" },
              { n: "Andrea Yates", c: "SQL Bootcamp 2025", t: "1 hour ago" },
              { n: "Robertjohn Martin", c: "AWS Certified Practitioner", t: "3 hours ago" },
              { n: "Pele Cataldi", c: "Python Bootcamp", t: "Yesterday" },
            ].map((r) => (
              <li key={r.n + r.c} className="flex items-center justify-between py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-primary text-xs font-bold text-primary-foreground">
                    {r.n.split(" ").map((p) => p[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{r.n}</p>
                    <p className="text-xs text-muted-foreground">enrolled in {r.c}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{r.t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-gradient-primary p-6 text-primary-foreground shadow-elevated">
          <Sparkles className="h-6 w-6" />
          <h3 className="mt-4 font-display text-xl font-bold">Upgrade to Educator Pro</h3>
          <p className="mt-2 text-sm text-primary-foreground/85">
            Earn 85% revenue, unlock branded certificates and advanced learner analytics.
          </p>
          <Button variant="secondary" size="sm" className="mt-5" asChild>
            <Link to="/pricing">
              See plans <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Create content modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(false)}>
          <div
            className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold">Create new content</h3>
                <p className="text-sm text-muted-foreground">Choose what you want to publish for your learners.</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {contentTypes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelected(t.id)}
                  className={`flex items-start gap-3 rounded-xl border-2 p-4 text-left transition-base ${
                    selected === t.id
                      ? "border-primary bg-primary-soft/40"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${t.color}`}>
                    <t.icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-sm font-bold">{t.title}</p>
                      {t.ai && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-primary-soft px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                          <Sparkles className="h-2.5 w-2.5" /> AI
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="hero"
                onClick={() => {
                  setOpen(false);
                  if (selected === "course") navigate("/dashboard/upload");
                  else if (selected === "path") navigate("/dashboard/paths");
                  else if (selected === "quiz") navigate("/dashboard/quiz");
                }}
              >
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardOverview;
