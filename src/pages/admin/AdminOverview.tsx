import { Link } from "react-router-dom";
import {
  Users,
  GraduationCap,
  DollarSign,
  ShieldCheck,
  TrendingUp,
  Activity,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Total users", value: "12,894", change: "+5.2%", icon: Users, bg: "bg-primary-soft", color: "text-primary" },
  { label: "Active educators", value: "856", change: "+12.4%", icon: GraduationCap, bg: "bg-success-soft", color: "text-success" },
  { label: "Platform revenue", value: "$284,120", change: "+18.6%", icon: DollarSign, bg: "bg-warning-soft", color: "text-warning" },
  { label: "Pending approvals", value: "23", change: "Needs review", icon: ShieldCheck, bg: "bg-[hsl(340_85%_96%)]", color: "text-[hsl(340_75%_55%)]" },
];

const approvals = [
  { name: "David Park", role: "Educator application", time: "12 min ago" },
  { name: "Modern React with TS", role: "Course submission", time: "1 hour ago" },
  { name: "Maria Lopez", role: "Educator application", time: "2 hours ago" },
  { name: "Advanced UX Patterns", role: "Course submission", time: "Yesterday" },
];

const activity = [
  { who: "Joeddy Moody", what: "purchased Pro plan", time: "2 min ago" },
  { who: "Andrea Yates", what: "published a new course", time: "8 min ago" },
  { who: "Robert Martin", what: "issued a $48 refund", time: "1 hour ago" },
  { who: "System", what: "deployed v3.2.0 to production", time: "3 hours ago" },
];

const AdminOverview = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="mb-2 inline-block rounded-md bg-destructive/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-destructive">
            Administrator
          </span>
          <h1 className="font-display text-3xl font-extrabold">Platform overview</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor users, revenue, and platform health across LMS.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to="/dashboard/admin/users">Manage users</Link>
          </Button>
          <Button variant="hero" asChild>
            <Link to="/dashboard/admin/approvals">
              Review approvals <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.bg}`}>
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </div>
              <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold text-foreground">
                {s.change}
              </span>
            </div>
            <p className="mt-4 font-display text-2xl font-extrabold">{s.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Revenue mock chart */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-xl font-bold">Platform revenue</h2>
            <p className="text-sm text-muted-foreground">Last 12 weeks</p>
          </div>
          <span className="flex items-center gap-1 text-sm font-semibold text-success">
            <TrendingUp className="h-4 w-4" /> +18.6% vs prior period
          </span>
        </div>
        <div className="flex h-44 items-end gap-2">
          {[42, 58, 51, 69, 64, 78, 72, 85, 80, 92, 88, 96].map((v, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-2">
              <div
                className="w-full rounded-t-lg bg-gradient-primary transition-all hover:opacity-80"
                style={{ height: `${v}%` }}
              />
              <span className="text-[10px] text-muted-foreground">W{i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold">Pending approvals</h3>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/admin/approvals">View all</Link>
            </Button>
          </div>
          <ul className="divide-y divide-border">
            {approvals.map((r) => (
              <li key={r.name} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning-soft text-warning">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{r.time}</span>
                  <Button size="sm" variant="soft">Review</Button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold">Live activity</h3>
            <Activity className="h-4 w-4 text-success" />
          </div>
          <ul className="divide-y divide-border">
            {activity.map((a, i) => (
              <li key={i} className="flex items-start gap-3 py-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-success" />
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-semibold">{a.who}</span>{" "}
                    <span className="text-muted-foreground">{a.what}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{a.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
