import { useMemo, useState } from "react";
import {
  Plus,
  Check,
  Search,
  MoreHorizontal,
  TrendingUp,
  Users,
  CreditCard,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

type Plan = {
  id: string;
  name: string;
  price: number;
  interval: "month" | "year";
  active: boolean;
  subscribers: number;
  features: string[];
  highlight?: boolean;
};

const INITIAL_PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 0,
    interval: "month",
    active: true,
    subscribers: 4280,
    features: ["Up to 3 courses", "Community access", "Basic certificates"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 19,
    interval: "month",
    active: true,
    subscribers: 2140,
    features: ["Unlimited courses", "Priority support", "Branded certificates", "Advanced analytics"],
    highlight: true,
  },
  {
    id: "team",
    name: "Team",
    price: 49,
    interval: "month",
    active: true,
    subscribers: 612,
    features: ["Up to 25 seats", "Cohort management", "SSO", "Dedicated CSM"],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 0,
    interval: "year",
    active: false,
    subscribers: 14,
    features: ["Custom contracts", "On-prem option", "SLA & audit logs"],
  },
];

const subscribers = [
  { id: "s1", name: "Joeddy Moody", email: "joeddy@LMS.io", plan: "Pro", status: "active", mrr: 19, renews: "Apr 30" },
  { id: "s2", name: "Andrea Yates", email: "andrea@LMS.io", plan: "Team", status: "active", mrr: 49, renews: "May 12" },
  { id: "s3", name: "Robert Martin", email: "rmartin@LMS.io", plan: "Pro", status: "past_due", mrr: 19, renews: "Apr 18" },
  { id: "s4", name: "Pele Cataldi", email: "pele@LMS.io", plan: "Starter", status: "active", mrr: 0, renews: "—" },
  { id: "s5", name: "Maya Chen", email: "maya@LMS.io", plan: "Pro", status: "canceled", mrr: 0, renews: "—" },
  { id: "s6", name: "Suki Nakamura", email: "suki@LMS.io", plan: "Team", status: "active", mrr: 49, renews: "Jun 02" },
];

const statusStyle: Record<string, string> = {
  active: "bg-success-soft text-success border-success/20",
  past_due: "bg-warning-soft text-warning border-warning/20",
  canceled: "bg-destructive/10 text-destructive border-destructive/20",
};

const AdminSubscriptions = () => {
  const [plans, setPlans] = useState<Plan[]>(INITIAL_PLANS);
  const [search, setSearch] = useState("");

  const totalMrr = plans.reduce((a, p) => a + (p.active ? p.price * p.subscribers : 0), 0);
  const totalSubs = plans.reduce((a, p) => a + p.subscribers, 0);
  const arpu = Math.round(totalMrr / Math.max(1, totalSubs));

  const filtered = useMemo(
    () =>
      subscribers.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.email.toLowerCase().includes(search.toLowerCase()),
      ),
    [search],
  );

  const togglePlan = (id: string) => {
    setPlans((prev) => prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)));
    toast({ title: "Plan updated" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="mb-2 inline-block rounded-md bg-destructive/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-destructive">
            Administrator
          </span>
          <h1 className="font-display text-3xl font-extrabold">Subscriptions & plans</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage pricing, monitor MRR and oversee active subscribers.
          </p>
        </div>
        <Button variant="hero">
          <Plus className="h-4 w-4" /> New plan
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <KPI icon={CreditCard} label="MRR" value={`$${totalMrr.toLocaleString()}`} accent="primary" />
        <KPI icon={Users} label="Active subscribers" value={totalSubs.toLocaleString()} accent="success" />
        <KPI icon={TrendingUp} label="ARPU" value={`$${arpu}`} accent="warning" />
      </div>

      <Tabs defaultValue="plans">
        <TabsList>
          <TabsTrigger value="plans">Plans</TabsTrigger>
          <TabsTrigger value="subs">Subscribers</TabsTrigger>
        </TabsList>

        <TabsContent value="plans" className="mt-5">
          <div className="grid gap-4 lg:grid-cols-4 md:grid-cols-2">
            {plans.map((p) => (
              <Card
                key={p.id}
                className={cn(
                  "relative overflow-hidden",
                  p.highlight && "border-primary shadow-elevated",
                  !p.active && "opacity-60",
                )}
              >
                {p.highlight && (
                  <div className="absolute right-3 top-3">
                    <Badge className="bg-primary text-primary-foreground hover:bg-primary">Most popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{p.name}</CardTitle>
                  <CardDescription>
                    {p.subscribers.toLocaleString()} subscribers
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-3xl font-extrabold">
                      {p.price === 0 && p.id === "enterprise" ? "Custom" : `$${p.price}`}
                    </span>
                    {p.price > 0 && <span className="text-xs text-muted-foreground">/{p.interval}</span>}
                  </div>
                  <ul className="space-y-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between border-t border-border pt-3">
                    <span className="text-xs font-semibold text-muted-foreground">Active</span>
                    <Switch checked={p.active} onCheckedChange={() => togglePlan(p.id)} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="subs" className="mt-5 space-y-4">
          <Card>
            <CardContent className="p-4">
              <div className="relative max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search subscribers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subscriber</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">MRR</TableHead>
                      <TableHead>Renews</TableHead>
                      <TableHead className="w-10"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((s) => (
                      <TableRow key={s.id}>
                        <TableCell>
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-xs font-bold text-primary-foreground">
                              {s.name.split(" ").map((p) => p[0]).join("")}
                            </div>
                            <div>
                              <p className="text-sm font-semibold">{s.name}</p>
                              <p className="text-xs text-muted-foreground">{s.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{s.plan}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize", statusStyle[s.status])}>
                            {s.status === "past_due" && <AlertCircle className="mr-1 h-3 w-3" />}
                            {s.status.replace("_", " ")}
                          </span>
                        </TableCell>
                        <TableCell className="text-right font-mono text-sm">${s.mrr}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{s.renews}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button size="sm" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => toast({ title: "Invoice sent" })}>
                                Send invoice
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast({ title: "Plan changed" })}>
                                Change plan
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => toast({ title: "Subscription canceled" })}
                              >
                                Cancel
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

const KPI = ({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof Users;
  label: string;
  value: string;
  accent: "primary" | "success" | "warning";
}) => {
  const map = {
    primary: "bg-primary-soft text-primary",
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning",
  };
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl", map[accent])}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="font-display text-2xl font-extrabold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdminSubscriptions;
