import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  Trophy,
  Flame,
  Sparkles,
  Star,
  Medal,
  Crown,
  Download,
  ArrowRight,
  CheckCircle2,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { toast } from "@/hooks/use-toast";

const POINTS_TOTAL = 1820;

const TIERS = [
  { id: "bronze", label: "Bronze", icon: Medal, min: 0, color: "bg-warning-soft text-warning" },
  { id: "silver", label: "Silver", icon: Star, min: 500, color: "bg-secondary text-foreground" },
  { id: "gold", label: "Gold", icon: Trophy, min: 1500, color: "bg-primary-soft text-primary" },
  { id: "platinum", label: "Platinum", icon: Crown, min: 5000, color: "bg-success-soft text-success" },
];

const certificates = [
  { id: "c1", title: "React Fundamentals", issued: "Mar 14, 2026", grade: "A", color: "from-primary to-primary-glow" },
  { id: "c2", title: "TypeScript Essentials", issued: "Feb 2, 2026", grade: "A-", color: "from-success to-primary" },
  { id: "c3", title: "UX Heuristics", issued: "Dec 12, 2025", grade: "B+", color: "from-warning to-primary" },
];

const badges = [
  { id: "b1", icon: Flame, label: "12-day streak", earned: true, color: "bg-destructive/10 text-destructive" },
  { id: "b2", icon: Sparkles, label: "First quiz", earned: true, color: "bg-primary-soft text-primary" },
  { id: "b3", icon: CheckCircle2, label: "Path complete", earned: true, color: "bg-success-soft text-success" },
  { id: "b4", icon: Target, label: "Perfect score", earned: false, color: "bg-secondary text-muted-foreground" },
  { id: "b5", icon: Trophy, label: "Top 10%", earned: false, color: "bg-secondary text-muted-foreground" },
  { id: "b6", icon: Star, label: "Mentor", earned: false, color: "bg-secondary text-muted-foreground" },
];

const leaderboard = [
  { rank: 1, name: "Suki Nakamura", points: 4820, avatar: "SN" },
  { rank: 2, name: "Andrea Yates", points: 3640, avatar: "AY" },
  { rank: 3, name: "Joeddy Moody", points: 2410, avatar: "JM" },
  { rank: 4, name: "You", points: POINTS_TOTAL, avatar: "ME", isMe: true },
  { rank: 5, name: "Maya Chen", points: 1620, avatar: "MC" },
  { rank: 6, name: "Robert Martin", points: 1340, avatar: "RM" },
];

const StudentRewards = () => {
  const { user } = useAuth();

  const { currentTier, nextTier, progressPct } = useMemo(() => {
    const sorted = [...TIERS].sort((a, b) => a.min - b.min);
    let current = sorted[0];
    let next = sorted[1];
    for (let i = 0; i < sorted.length; i++) {
      if (POINTS_TOTAL >= sorted[i].min) {
        current = sorted[i];
        next = sorted[i + 1] ?? sorted[i];
      }
    }
    const span = Math.max(1, next.min - current.min);
    const pct = next === current ? 100 : Math.min(100, ((POINTS_TOTAL - current.min) / span) * 100);
    return { currentTier: current, nextTier: next, progressPct: pct };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
          ← Back to dashboard
        </Link>
        <div className="mt-2">
          <h1 className="font-display text-3xl font-extrabold">Rewards & certificates</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track your tier progress, collect badges and download earned certificates.
          </p>
        </div>
      </div>

      {/* Hero status card */}
      <Card className="overflow-hidden border-primary/30">
        <div className="grid gap-0 lg:grid-cols-3">
          <div className="bg-gradient-primary p-6 text-primary-foreground lg:col-span-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-foreground/80">
              <currentTier.icon className="h-4 w-4" /> {currentTier.label} tier
            </div>
            <p className="mt-2 font-display text-4xl font-extrabold">
              {POINTS_TOTAL.toLocaleString()} <span className="text-base font-bold text-primary-foreground/80">pts</span>
            </p>
            <p className="mt-1 text-sm text-primary-foreground/85">
              Hi {user?.name?.split(" ")[0] ?? "Learner"} — keep going to unlock {nextTier.label}.
            </p>

            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-semibold text-primary-foreground/85">
                <span>{currentTier.label}</span>
                <span>
                  {nextTier === currentTier ? "Max tier" : `${nextTier.min - POINTS_TOTAL} pts to ${nextTier.label}`}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-primary-foreground/20">
                <div className="h-full rounded-full bg-primary-foreground" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 p-6 lg:grid-cols-1">
            <Stat icon={Flame} label="Day streak" value="12" />
            <Stat icon={Award} label="Certificates" value={certificates.length.toString()} />
            <Stat icon={Trophy} label="Badges" value={badges.filter((b) => b.earned).length.toString()} />
          </div>
        </div>
      </Card>

      <Tabs defaultValue="certificates">
        <TabsList>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
          <TabsTrigger value="badges">Badges</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
        </TabsList>

        {/* Certificates */}
        <TabsContent value="certificates" className="mt-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c) => (
              <Card key={c.id} className="overflow-hidden">
                <div className={cn("relative h-32 bg-gradient-to-br", c.color)}>
                  <Award className="absolute right-4 top-4 h-8 w-8 text-primary-foreground/80" />
                  <div className="absolute bottom-3 left-4">
                    <Badge className="bg-background/90 text-foreground hover:bg-background">Grade {c.grade}</Badge>
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-display text-base font-bold">{c.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">Issued {c.issued}</p>
                  <div className="mt-4 flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => toast({ title: "Certificate downloaded" })}
                    >
                      <Download className="h-3.5 w-3.5" /> PDF
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="flex-1"
                      onClick={() => toast({ title: "Link copied" })}
                    >
                      Share <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Badges */}
        <TabsContent value="badges" className="mt-5">
          <Card>
            <CardHeader>
              <CardTitle>Badge collection</CardTitle>
              <CardDescription>Achievements you've unlocked across your learning journey.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {badges.map((b) => (
                  <div
                    key={b.id}
                    className={cn(
                      "flex flex-col items-center rounded-xl border p-4 text-center transition-base",
                      b.earned ? "border-primary/30 bg-card hover:shadow-elevated" : "border-dashed border-border bg-secondary/40 opacity-60",
                    )}
                  >
                    <div className={cn("flex h-14 w-14 items-center justify-center rounded-full", b.color)}>
                      <b.icon className="h-6 w-6" />
                    </div>
                    <p className="mt-3 text-xs font-semibold leading-tight">{b.label}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                      {b.earned ? "Earned" : "Locked"}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Leaderboard */}
        <TabsContent value="leaderboard" className="mt-5">
          <Card>
            <CardHeader>
              <CardTitle>Cohort leaderboard</CardTitle>
              <CardDescription>Weekly ranking based on total points earned.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {leaderboard.map((row) => (
                  <li
                    key={row.rank}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3 transition-base",
                      row.isMe ? "border-primary bg-primary-soft/40" : "border-border bg-card",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-sm font-extrabold",
                        row.rank === 1 && "bg-warning-soft text-warning",
                        row.rank === 2 && "bg-secondary text-foreground",
                        row.rank === 3 && "bg-destructive/10 text-destructive",
                        row.rank > 3 && "bg-secondary text-muted-foreground",
                      )}
                    >
                      {row.rank}
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-xs font-bold text-primary-foreground">
                      {row.avatar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{row.name}</p>
                      <p className="text-xs text-muted-foreground">{row.points.toLocaleString()} pts</p>
                    </div>
                    {row.rank <= 3 && <Trophy className="h-4 w-4 text-warning" />}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

const Stat = ({ icon: Icon, label, value }: { icon: typeof Trophy; label: string; value: string }) => (
  <div className="rounded-xl border border-border bg-card p-3 text-center">
    <Icon className="mx-auto h-4 w-4 text-primary" />
    <p className="mt-2 font-display text-lg font-extrabold">{value}</p>
    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
  </div>
);

export default StudentRewards;
