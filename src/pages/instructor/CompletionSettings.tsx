import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  RefreshCw,
  Trophy,
  Save,
  Sparkles,
  Star,
  Medal,
  Crown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const TIERS = [
  { id: "bronze", label: "Bronze", icon: Medal, color: "bg-warning-soft text-warning", min: 0 },
  { id: "silver", label: "Silver", icon: Star, color: "bg-secondary text-foreground", min: 500 },
  { id: "gold", label: "Gold", icon: Trophy, color: "bg-primary-soft text-primary", min: 1500 },
  { id: "platinum", label: "Platinum", icon: Crown, color: "bg-success-soft text-success", min: 5000 },
];

const CompletionSettings = () => {
  // Certifications
  const [certEnabled, setCertEnabled] = useState(true);
  const [certName, setCertName] = useState("Certificate of Completion");
  const [certThreshold, setCertThreshold] = useState([80]);
  const [certSignature, setCertSignature] = useState("LMS Academy");
  const [certNotes, setCertNotes] = useState("Awarded for successful completion of the program.");

  // Re-enrollment
  const [reenrollEnabled, setReenrollEnabled] = useState(true);
  const [reenrollWindow, setReenrollWindow] = useState("30");
  const [autoReenroll, setAutoReenroll] = useState(false);
  const [maxAttempts, setMaxAttempts] = useState("3");

  // Gamification
  const [gamifyEnabled, setGamifyEnabled] = useState(true);
  const [pointsLesson, setPointsLesson] = useState("10");
  const [pointsQuiz, setPointsQuiz] = useState("50");
  const [pointsPath, setPointsPath] = useState("250");
  const [streakBonus, setStreakBonus] = useState(true);
  const [leaderboard, setLeaderboard] = useState(true);

  const save = () => {
    toast({
      title: "Settings saved",
      description: "Completion, re-enrollment and gamification rules updated.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to dashboard
        </Link>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-extrabold">Completion Settings</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Define how learners earn certificates, repeat content and collect points.
            </p>
          </div>
          <Button variant="hero" onClick={save}>
            <Save className="h-4 w-4" /> Save changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="certification">
        <TabsList className="grid w-full max-w-xl grid-cols-3">
          <TabsTrigger value="certification">
            <Award className="mr-2 h-4 w-4" /> Certification
          </TabsTrigger>
          <TabsTrigger value="reenroll">
            <RefreshCw className="mr-2 h-4 w-4" /> Re-enrollment
          </TabsTrigger>
          <TabsTrigger value="gamify">
            <Trophy className="mr-2 h-4 w-4" /> Gamification
          </TabsTrigger>
        </TabsList>

        {/* Certification */}
        <TabsContent value="certification" className="mt-6 space-y-6">
          <Card>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div>
                <CardTitle>Certificate of completion</CardTitle>
                <CardDescription>Issued automatically when learners meet the threshold.</CardDescription>
              </div>
              <Switch checked={certEnabled} onCheckedChange={setCertEnabled} />
            </CardHeader>
            <CardContent className={cn("space-y-5", !certEnabled && "pointer-events-none opacity-50")}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="cname">Certificate name</Label>
                  <Input id="cname" value={certName} onChange={(e) => setCertName(e.target.value)} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="csig">Signed by</Label>
                  <Input id="csig" value={certSignature} onChange={(e) => setCertSignature(e.target.value)} className="mt-1.5" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <Label>Pass threshold</Label>
                  <span className="text-sm font-bold text-primary">{certThreshold[0]}%</span>
                </div>
                <Slider value={certThreshold} onValueChange={setCertThreshold} min={50} max={100} step={5} className="mt-3" />
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Learners must score at least {certThreshold[0]}% across required assessments.
                </p>
              </div>
              <div>
                <Label htmlFor="cnotes">Certificate notes</Label>
                <Textarea id="cnotes" value={certNotes} onChange={(e) => setCertNotes(e.target.value)} rows={3} className="mt-1.5" />
              </div>

              {/* Preview */}
              <div className="rounded-2xl border-2 border-dashed border-primary/30 bg-gradient-to-br from-primary-soft/40 to-background p-6">
                <div className="text-center">
                  <Award className="mx-auto h-10 w-10 text-primary" />
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Preview</p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold">{certName || "Certificate"}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Awarded to <span className="font-semibold text-foreground">[Learner Name]</span></p>
                  <p className="mt-1 text-xs text-muted-foreground">{certNotes}</p>
                  <Separator className="my-4" />
                  <p className="font-display text-sm font-bold">{certSignature}</p>
                  <p className="text-[11px] text-muted-foreground">Authorised signatory</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Re-enrollment */}
        <TabsContent value="reenroll" className="mt-6 space-y-6">
          <Card>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div>
                <CardTitle>Re-enrollment logic</CardTitle>
                <CardDescription>Control if and when learners can retake content.</CardDescription>
              </div>
              <Switch checked={reenrollEnabled} onCheckedChange={setReenrollEnabled} />
            </CardHeader>
            <CardContent className={cn("space-y-5", !reenrollEnabled && "pointer-events-none opacity-50")}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label>Cooldown window</Label>
                  <Select value={reenrollWindow} onValueChange={setReenrollWindow}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">No cooldown</SelectItem>
                      <SelectItem value="7">7 days</SelectItem>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="90">90 days</SelectItem>
                      <SelectItem value="365">1 year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="ma">Maximum attempts</Label>
                  <Input id="ma" type="number" min={1} value={maxAttempts} onChange={(e) => setMaxAttempts(e.target.value)} className="mt-1.5" />
                </div>
              </div>

              <div className="flex items-start justify-between rounded-xl border border-border bg-secondary/40 p-4">
                <div className="pr-4">
                  <p className="text-sm font-semibold">Auto re-enroll on expiry</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    When a learner's certificate expires, automatically place them back into the path.
                  </p>
                </div>
                <Switch checked={autoReenroll} onCheckedChange={setAutoReenroll} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Gamification */}
        <TabsContent value="gamify" className="mt-6 space-y-6">
          <Card>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div>
                <CardTitle>Gamification points</CardTitle>
                <CardDescription>Reward learners for engagement and progression.</CardDescription>
              </div>
              <Switch checked={gamifyEnabled} onCheckedChange={setGamifyEnabled} />
            </CardHeader>
            <CardContent className={cn("space-y-6", !gamifyEnabled && "pointer-events-none opacity-50")}>
              <div className="grid gap-4 sm:grid-cols-3">
                <PointsField label="Per lesson" value={pointsLesson} setValue={setPointsLesson} icon={Sparkles} />
                <PointsField label="Per quiz passed" value={pointsQuiz} setValue={setPointsQuiz} icon={Star} />
                <PointsField label="Per path completed" value={pointsPath} setValue={setPointsPath} icon={Trophy} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
                  <div>
                    <p className="text-sm font-semibold">Streak bonus</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">Double points on 5-day streaks.</p>
                  </div>
                  <Switch checked={streakBonus} onCheckedChange={setStreakBonus} />
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
                  <div>
                    <p className="text-sm font-semibold">Public leaderboard</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">Show rankings to all learners.</p>
                  </div>
                  <Switch checked={leaderboard} onCheckedChange={setLeaderboard} />
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Tier thresholds
                </p>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {TIERS.map((t) => (
                    <div key={t.id} className="rounded-xl border border-border bg-card p-4">
                      <div className={cn("inline-flex h-9 w-9 items-center justify-center rounded-lg", t.color)}>
                        <t.icon className="h-4 w-4" />
                      </div>
                      <p className="mt-3 font-display text-sm font-bold">{t.label}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">From {t.min.toLocaleString()} pts</p>
                      <Badge variant="secondary" className="mt-2 text-[10px]">
                        {t.id}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

const PointsField = ({
  label,
  value,
  setValue,
  icon: Icon,
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  icon: typeof Sparkles;
}) => (
  <div className="rounded-xl border border-border bg-card p-4">
    <div className="flex items-center gap-2">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-soft text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</Label>
    </div>
    <div className="mt-3 flex items-baseline gap-1.5">
      <Input
        type="number"
        min={0}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-12 border-0 bg-transparent p-0 font-display text-3xl font-extrabold focus-visible:ring-0"
      />
      <span className="text-xs font-semibold text-muted-foreground">pts</span>
    </div>
  </div>
);

export default CompletionSettings;
