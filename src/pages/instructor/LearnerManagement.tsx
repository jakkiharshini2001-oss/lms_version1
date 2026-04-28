import { useMemo, useState } from "react";
import { ArrowLeft, Search, UserPlus, Users, CheckCircle2, Clock, Mail, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

type Learner = {
  id: string;
  name: string;
  email: string;
  cohort: "A" | "B" | "C";
  progress: number;
  lastActive: string;
  status: "active" | "invited" | "paused";
  assignments: Record<string, boolean>;
};

const ASSIGNMENTS = [
  { id: "a1", label: "Frontend Path" },
  { id: "a2", label: "TypeScript Quiz" },
  { id: "a3", label: "Capstone Project" },
];

const SEED: Learner[] = [
  { id: "u1", name: "Joeddy Moody", email: "joeddy@LMS.io", cohort: "A", progress: 78, lastActive: "2h ago", status: "active", assignments: { a1: true, a2: true, a3: false } },
  { id: "u2", name: "Andrea Yates", email: "andrea@LMS.io", cohort: "A", progress: 92, lastActive: "1h ago", status: "active", assignments: { a1: true, a2: true, a3: true } },
  { id: "u3", name: "Robert Martin", email: "rmartin@LMS.io", cohort: "B", progress: 45, lastActive: "Yesterday", status: "active", assignments: { a1: true, a2: false, a3: false } },
  { id: "u4", name: "Pele Cataldi", email: "pele@LMS.io", cohort: "B", progress: 12, lastActive: "3 days ago", status: "paused", assignments: { a1: false, a2: false, a3: false } },
  { id: "u5", name: "Maya Chen", email: "maya@LMS.io", cohort: "C", progress: 64, lastActive: "5h ago", status: "active", assignments: { a1: true, a2: true, a3: false } },
  { id: "u6", name: "Devon Rivera", email: "devon@LMS.io", cohort: "C", progress: 0, lastActive: "—", status: "invited", assignments: { a1: false, a2: false, a3: false } },
  { id: "u7", name: "Suki Nakamura", email: "suki@LMS.io", cohort: "A", progress: 100, lastActive: "Today", status: "active", assignments: { a1: true, a2: true, a3: true } },
  { id: "u8", name: "Alex Petrov", email: "alex@LMS.io", cohort: "B", progress: 33, lastActive: "1 week ago", status: "paused", assignments: { a1: true, a2: false, a3: false } },
];

const statusStyles: Record<Learner["status"], string> = {
  active: "bg-success-soft text-success border-success/20",
  invited: "bg-primary-soft text-primary border-primary/20",
  paused: "bg-warning-soft text-warning border-warning/20",
};

const LearnerManagement = () => {
  const [learners, setLearners] = useState<Learner[]>(SEED);
  const [search, setSearch] = useState("");
  const [cohort, setCohort] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [picked, setPicked] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return learners.filter((l) => {
      const s = search.toLowerCase();
      const matchSearch = l.name.toLowerCase().includes(s) || l.email.toLowerCase().includes(s);
      const matchCohort = cohort === "all" || l.cohort === cohort;
      const matchStatus = status === "all" || l.status === status;
      return matchSearch && matchCohort && matchStatus;
    });
  }, [learners, search, cohort, status]);

  const toggleAssignment = (learnerId: string, assignmentId: string) => {
    setLearners((prev) =>
      prev.map((l) =>
        l.id === learnerId
          ? { ...l, assignments: { ...l.assignments, [assignmentId]: !l.assignments[assignmentId] } }
          : l,
      ),
    );
  };

  const pickedIds = Object.entries(picked).filter(([, v]) => v).map(([k]) => k);
  const allVisibleChecked = filtered.length > 0 && filtered.every((l) => picked[l.id]);

  const togglePickAllVisible = () => {
    const next = { ...picked };
    if (allVisibleChecked) filtered.forEach((l) => delete next[l.id]);
    else filtered.forEach((l) => (next[l.id] = true));
    setPicked(next);
  };

  const bulkAssign = (assignmentId: string, value: boolean) => {
    setLearners((prev) =>
      prev.map((l) => (pickedIds.includes(l.id) ? { ...l, assignments: { ...l.assignments, [assignmentId]: value } } : l)),
    );
    toast({
      title: value ? "Assignments added" : "Assignments removed",
      description: `${pickedIds.length} learner${pickedIds.length === 1 ? "" : "s"} updated.`,
    });
  };

  const stats = useMemo(() => {
    const active = learners.filter((l) => l.status === "active").length;
    const completion = Math.round(learners.reduce((a, l) => a + l.progress, 0) / learners.length);
    const invited = learners.filter((l) => l.status === "invited").length;
    return { active, completion, invited };
  }, [learners]);

  return (
    <div className="space-y-6">
      <div>
        <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to dashboard
        </Link>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-extrabold">Learner Management</h1>
            <p className="mt-1 text-sm text-muted-foreground">Assign content, track progress and keep cohorts moving.</p>
          </div>
          <Button variant="hero">
            <UserPlus className="h-4 w-4" /> Invite learners
          </Button>
        </div>
      </div>

      {/* Stat tiles */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile icon={Users} label="Active learners" value={stats.active.toString()} accent="primary" />
        <StatTile icon={CheckCircle2} label="Avg. completion" value={`${stats.completion}%`} accent="success" />
        <StatTile icon={Mail} label="Pending invites" value={stats.invited.toString()} accent="warning" />
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-2 p-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={cohort} onValueChange={setCohort}>
            <SelectTrigger className="w-[140px]">
              <Filter className="h-3.5 w-3.5" />
              <SelectValue placeholder="Cohort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All cohorts</SelectItem>
              <SelectItem value="A">Cohort A</SelectItem>
              <SelectItem value="B">Cohort B</SelectItem>
              <SelectItem value="C">Cohort C</SelectItem>
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="invited">Invited</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Bulk actions */}
      {pickedIds.length > 0 && (
        <Card className="border-primary/40 bg-primary-soft/30">
          <CardContent className="flex flex-wrap items-center gap-2 p-3">
            <p className="mr-auto text-sm font-semibold">
              {pickedIds.length} learner{pickedIds.length === 1 ? "" : "s"} selected
            </p>
            {ASSIGNMENTS.map((a) => (
              <div key={a.id} className="flex items-center gap-1">
                <Button size="sm" variant="outline" onClick={() => bulkAssign(a.id, true)}>
                  + {a.label}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => bulkAssign(a.id, false)}>
                  −
                </Button>
              </div>
            ))}
            <Button size="sm" variant="ghost" onClick={() => setPicked({})}>
              Clear
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Grid */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10">
                    <Checkbox checked={allVisibleChecked} onCheckedChange={togglePickAllVisible} />
                  </TableHead>
                  <TableHead>Learner</TableHead>
                  <TableHead>Cohort</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Status</TableHead>
                  {ASSIGNMENTS.map((a) => (
                    <TableHead key={a.id} className="text-center">
                      {a.label}
                    </TableHead>
                  ))}
                  <TableHead>Last active</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell>
                      <Checkbox
                        checked={!!picked[l.id]}
                        onCheckedChange={(v) => setPicked({ ...picked, [l.id]: !!v })}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-xs font-bold text-primary-foreground">
                          {l.name.split(" ").map((p) => p[0]).join("")}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold leading-tight">{l.name}</p>
                          <p className="text-xs text-muted-foreground">{l.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-mono">{l.cohort}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-secondary">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${l.progress}%` }} />
                        </div>
                        <span className="text-xs font-semibold tabular-nums">{l.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize", statusStyles[l.status])}>
                        {l.status}
                      </span>
                    </TableCell>
                    {ASSIGNMENTS.map((a) => (
                      <TableCell key={a.id} className="text-center">
                        <Switch
                          checked={!!l.assignments[a.id]}
                          onCheckedChange={() => toggleAssignment(l.id, a.id)}
                        />
                      </TableCell>
                    ))}
                    <TableCell>
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {l.lastActive}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} className="py-12 text-center text-sm text-muted-foreground">
                      No learners match your filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const StatTile = ({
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

export default LearnerManagement;
