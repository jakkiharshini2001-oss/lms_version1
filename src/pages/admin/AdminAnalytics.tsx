import { Link } from "react-router-dom";
import {
  Users,
  GraduationCap,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Activity,
  ArrowRight,
  PieChart as PieIcon,
  BarChart3,
  Globe,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const kpis = [
  { label: "MRR", value: "$48,290", change: "+12.4%", trend: "up", icon: DollarSign, accent: "primary" },
  { label: "Active learners", value: "8,432", change: "+8.1%", trend: "up", icon: Users, accent: "success" },
  { label: "New educators", value: "126", change: "+24.8%", trend: "up", icon: GraduationCap, accent: "warning" },
  { label: "Churn rate", value: "2.4%", change: "-0.6%", trend: "down", icon: TrendingDown, accent: "destructive" },
];

const revenueSeries = [
  { m: "Jan", revenue: 18200, refunds: 420 },
  { m: "Feb", revenue: 22400, refunds: 510 },
  { m: "Mar", revenue: 26100, refunds: 380 },
  { m: "Apr", revenue: 31800, refunds: 640 },
  { m: "May", revenue: 35200, refunds: 540 },
  { m: "Jun", revenue: 41500, refunds: 720 },
  { m: "Jul", revenue: 44800, refunds: 510 },
  { m: "Aug", revenue: 48290, refunds: 600 },
];

const categoryShare = [
  { name: "Development", value: 38 },
  { name: "Design", value: 24 },
  { name: "Data", value: 18 },
  { name: "Marketing", value: 12 },
  { name: "Business", value: 8 },
];

const COLORS = ["hsl(var(--primary))", "hsl(var(--success))", "hsl(var(--warning))", "hsl(var(--destructive))", "hsl(var(--muted-foreground))"];

const cohorts = [
  { week: "W1", new_: 320, returning: 410 },
  { week: "W2", new_: 380, returning: 460 },
  { week: "W3", new_: 410, returning: 520 },
  { week: "W4", new_: 480, returning: 560 },
  { week: "W5", new_: 520, returning: 610 },
  { week: "W6", new_: 580, returning: 680 },
];

const geo = [
  { country: "United States", users: 4220, pct: 38 },
  { country: "United Kingdom", users: 1840, pct: 17 },
  { country: "Germany", users: 1210, pct: 11 },
  { country: "India", users: 980, pct: 9 },
  { country: "Brazil", users: 710, pct: 6 },
];

const accentMap = {
  primary: "bg-primary-soft text-primary",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  destructive: "bg-destructive/10 text-destructive",
} as const;

const AdminAnalytics = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="mb-2 inline-block rounded-md bg-destructive/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-destructive">
            Administrator
          </span>
          <h1 className="font-display text-3xl font-extrabold">Analytics & insights</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Revenue, retention and category performance across the platform.
          </p>
        </div>
        <Tabs defaultValue="30d">
          <TabsList>
            <TabsTrigger value="7d">7d</TabsTrigger>
            <TabsTrigger value="30d">30d</TabsTrigger>
            <TabsTrigger value="90d">90d</TabsTrigger>
            <TabsTrigger value="ytd">YTD</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", accentMap[k.accent as keyof typeof accentMap])}>
                  <k.icon className="h-5 w-5" />
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 rounded-md px-2 py-0.5 text-[11px] font-semibold",
                    k.trend === "up" ? "bg-success-soft text-success" : "bg-destructive/10 text-destructive",
                  )}
                >
                  {k.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {k.change}
                </span>
              </div>
              <p className="mt-4 font-display text-2xl font-extrabold">{k.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{k.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>Revenue trend</CardTitle>
                <CardDescription>Monthly platform revenue & refunds</CardDescription>
              </div>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueSeries}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="m" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fill="url(#rev)" strokeWidth={2} />
                <Area type="monotone" dataKey="refunds" stroke="hsl(var(--destructive))" fill="transparent" strokeWidth={1.5} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>Category mix</CardTitle>
                <CardDescription>Share of enrollments</CardDescription>
              </div>
              <PieIcon className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryShare} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                  {categoryShare.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>New vs returning learners</CardTitle>
            <CardDescription>Last 6 weeks</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cohorts}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="new_" name="New" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                <Bar dataKey="returning" name="Returning" fill="hsl(var(--success))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>Top regions</CardTitle>
                <CardDescription>By active users</CardDescription>
              </div>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3.5">
              {geo.map((g) => (
                <li key={g.country}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold">{g.country}</span>
                    <span className="text-muted-foreground">{g.users.toLocaleString()}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full bg-gradient-primary" style={{ width: `${g.pct}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <Button variant="ghost" size="sm" className="mt-4 w-full" asChild>
              <Link to="/dashboard/admin/users">
                View all users <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Live activity</CardTitle>
              <CardDescription>Real-time platform events</CardDescription>
            </div>
            <Badge className="bg-success-soft text-success hover:bg-success-soft">
              <Activity className="mr-1 h-3 w-3" /> Live
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="divide-y divide-border">
            {[
              { who: "Joeddy Moody", what: "purchased Pro plan", time: "2 min ago" },
              { who: "Andrea Yates", what: "published a new course", time: "8 min ago" },
              { who: "Robert Martin", what: "issued a $48 refund", time: "1 hour ago" },
              { who: "System", what: "deployed v3.2.0 to production", time: "3 hours ago" },
            ].map((a, i) => (
              <li key={i} className="flex items-start gap-3 py-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 animate-pulse rounded-full bg-success" />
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
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminAnalytics;
