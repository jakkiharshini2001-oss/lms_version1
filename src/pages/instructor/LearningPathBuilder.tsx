import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Image as ImageIcon,
  Library,
  Plus,
  Search,
  Trash2,
  Upload,
  Video,
  FileText,
  GripVertical,
  Sparkles,
  Save,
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
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

type Step = 1 | 2 | 3 | 4;

type LibraryItem = {
  id: string;
  title: string;
  type: "video" | "pdf" | "quiz";
  duration: string;
  category: string;
};

type SelectedLesson = LibraryItem & { order: number };

const STEPS: { id: Step; label: string; desc: string }[] = [
  { id: 1, label: "Details", desc: "Title, category, audience" },
  { id: 2, label: "Media", desc: "Cover & promo upload" },
  { id: 3, label: "Lessons", desc: "Add from library" },
  { id: 4, label: "Review", desc: "Confirm & publish" },
];

const LIBRARY: LibraryItem[] = [
  { id: "l1", title: "Intro to React Hooks", type: "video", duration: "12:40", category: "Development" },
  { id: "l2", title: "State Management Patterns", type: "video", duration: "18:05", category: "Development" },
  { id: "l3", title: "TypeScript Cheatsheet", type: "pdf", duration: "8 pages", category: "Development" },
  { id: "l4", title: "UX Heuristics Quiz", type: "quiz", duration: "10 q", category: "Design" },
  { id: "l5", title: "Color Theory Foundations", type: "video", duration: "22:11", category: "Design" },
  { id: "l6", title: "SQL Joins Deep Dive", type: "video", duration: "31:50", category: "Data" },
  { id: "l7", title: "Pandas Reference", type: "pdf", duration: "14 pages", category: "Data" },
  { id: "l8", title: "Brand Strategy Quiz", type: "quiz", duration: "12 q", category: "Marketing" },
  { id: "l9", title: "Storytelling for Decks", type: "video", duration: "16:24", category: "Marketing" },
];

const typeIcon = {
  video: Video,
  pdf: FileText,
  quiz: Sparkles,
} as const;

const typeColor = {
  video: "bg-primary-soft text-primary",
  pdf: "bg-warning-soft text-warning",
  quiz: "bg-success-soft text-success",
} as const;

const LearningPathBuilder = () => {
  const [step, setStep] = useState<Step>(1);

  // Step 1
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [category, setCategory] = useState("Development");
  const [level, setLevel] = useState("Beginner");
  const [audience, setAudience] = useState("");

  // Step 2
  const [coverName, setCoverName] = useState<string | null>(null);
  const [promoName, setPromoName] = useState<string | null>(null);

  // Step 3
  const [lessons, setLessons] = useState<SelectedLesson[]>([]);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [librarySearch, setLibrarySearch] = useState("");
  const [libraryPicked, setLibraryPicked] = useState<Record<string, boolean>>({});
  const [libraryFilter, setLibraryFilter] = useState<string>("all");

  const filteredLibrary = useMemo(() => {
    return LIBRARY.filter((i) => {
      const matchSearch = i.title.toLowerCase().includes(librarySearch.toLowerCase());
      const matchType = libraryFilter === "all" || i.type === libraryFilter;
      return matchSearch && matchType;
    });
  }, [librarySearch, libraryFilter]);

  const pickedCount = Object.values(libraryPicked).filter(Boolean).length;

  const addPickedToPath = () => {
    const additions = LIBRARY.filter((i) => libraryPicked[i.id] && !lessons.some((l) => l.id === i.id)).map(
      (i, idx) => ({ ...i, order: lessons.length + idx + 1 }),
    );
    setLessons([...lessons, ...additions]);
    setLibraryPicked({});
    setLibraryOpen(false);
    toast({ title: "Lessons added", description: `${additions.length} lesson${additions.length === 1 ? "" : "s"} added to path.` });
  };

  const removeLesson = (id: string) => {
    setLessons(lessons.filter((l) => l.id !== id).map((l, idx) => ({ ...l, order: idx + 1 })));
  };

  const moveLesson = (id: string, dir: -1 | 1) => {
    const idx = lessons.findIndex((l) => l.id === id);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= lessons.length) return;
    const next = [...lessons];
    [next[idx], next[target]] = [next[target], next[idx]];
    setLessons(next.map((l, i) => ({ ...l, order: i + 1 })));
  };

  const canNext =
    (step === 1 && title.trim().length > 2 && summary.trim().length > 5) ||
    (step === 2) ||
    (step === 3 && lessons.length > 0) ||
    step === 4;

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>, set: (n: string) => void) => {
    const f = e.target.files?.[0];
    if (f) set(f.name);
  };

  const publish = () => {
    toast({
      title: "Learning path published",
      description: `"${title}" is live with ${lessons.length} lessons.`,
    });
    setStep(1);
    setTitle("");
    setSummary("");
    setLessons([]);
    setCoverName(null);
    setPromoName(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to dashboard
          </Link>
          <h1 className="mt-2 font-display text-3xl font-extrabold">Learning Path Builder</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Bundle lessons, media and assessments into a guided journey.
          </p>
        </div>
        <Badge variant="secondary" className="rounded-full px-3 py-1.5 text-xs">
          Step {step} of 4 · {STEPS[step - 1].label}
        </Badge>
      </div>

      {/* Stepper */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          <ol className="grid gap-3 sm:grid-cols-4">
            {STEPS.map((s, i) => {
              const completed = step > s.id;
              const active = step === s.id;
              return (
                <li
                  key={s.id}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-3 transition-base",
                    active && "border-primary bg-primary-soft/40",
                    completed && "border-success/40 bg-success-soft/40",
                    !active && !completed && "border-border bg-card",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                      completed && "bg-success text-success-foreground",
                      active && "bg-primary text-primary-foreground",
                      !active && !completed && "bg-secondary text-muted-foreground",
                    )}
                  >
                    {completed ? <Check className="h-4 w-4" /> : i + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-tight">{s.label}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{s.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>

      {/* Step content */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Path details</CardTitle>
            <CardDescription>Give learners a clear sense of what they'll achieve.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="title">Path title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Frontend Engineering Fundamentals"
                className="mt-1.5"
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="summary">Short summary</Label>
              <Textarea
                id="summary"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="A 2–3 sentence pitch shown on the path card."
                rows={3}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Development", "Design", "Data", "Marketing", "Business"].map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Difficulty</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Beginner", "Intermediate", "Advanced"].map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="audience">Intended audience</Label>
              <Input
                id="audience"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder="e.g. Junior developers transitioning to React"
                className="mt-1.5"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Media uploads</CardTitle>
            <CardDescription>Upload a cover image and an optional promo video.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <UploadDropzone
              icon={ImageIcon}
              title="Cover image"
              hint="PNG or JPG · Recommended 1600×900"
              fileName={coverName}
              accept="image/*"
              onChange={(e) => handleFile(e, setCoverName)}
            />
            <UploadDropzone
              icon={Video}
              title="Promo video"
              hint="MP4 or MOV · Up to 200MB"
              fileName={promoName}
              accept="video/*"
              onChange={(e) => handleFile(e, setPromoName)}
            />
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader className="flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Lessons in this path</CardTitle>
              <CardDescription>Drag to reorder or pull existing lessons from your library.</CardDescription>
            </div>
            <Button variant="hero" onClick={() => setLibraryOpen(true)}>
              <Library className="h-4 w-4" />
              Select from Library
            </Button>
          </CardHeader>
          <CardContent>
            {lessons.length === 0 ? (
              <div className="rounded-xl border-2 border-dashed border-border bg-secondary/40 p-10 text-center">
                <Library className="mx-auto h-8 w-8 text-muted-foreground" />
                <p className="mt-3 font-display text-base font-bold">No lessons yet</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Bulk-add videos, PDFs and quizzes from your content library.
                </p>
                <Button variant="outline" className="mt-4" onClick={() => setLibraryOpen(true)}>
                  <Plus className="h-4 w-4" /> Add lessons
                </Button>
              </div>
            ) : (
              <ul className="space-y-2">
                {lessons.map((l) => {
                  const Icon = typeIcon[l.type];
                  return (
                    <li
                      key={l.id}
                      className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-base hover:border-primary/40"
                    >
                      <button className="text-muted-foreground hover:text-foreground" aria-label="Reorder">
                        <GripVertical className="h-4 w-4" />
                      </button>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-secondary text-xs font-bold">
                        {l.order}
                      </span>
                      <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", typeColor[l.type])}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{l.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {l.category} · {l.duration}
                        </p>
                      </div>
                      <div className="hidden items-center gap-1 sm:flex">
                        <Button size="sm" variant="ghost" onClick={() => moveLesson(l.id, -1)}>
                          ↑
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => moveLesson(l.id, 1)}>
                          ↓
                        </Button>
                      </div>
                      <Button size="sm" variant="ghost" onClick={() => removeLesson(l.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>
      )}

      {step === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Review & publish</CardTitle>
            <CardDescription>Confirm details before making the path live for learners.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <ReviewRow label="Title" value={title || "—"} />
              <ReviewRow label="Category" value={`${category} · ${level}`} />
              <ReviewRow label="Audience" value={audience || "—"} />
              <ReviewRow label="Lessons" value={`${lessons.length} items`} />
              <ReviewRow label="Cover" value={coverName ?? "Not uploaded"} />
              <ReviewRow label="Promo" value={promoName ?? "Not uploaded"} />
            </div>
            <Separator />
            <div className="rounded-xl border border-border bg-secondary/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Summary</p>
              <p className="mt-1.5 text-sm">{summary || "No summary provided."}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Footer nav */}
      <div className="flex items-center justify-between">
        <Button variant="outline" disabled={step === 1} onClick={() => setStep((step - 1) as Step)}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        {step < 4 ? (
          <Button variant="hero" disabled={!canNext} onClick={() => setStep((step + 1) as Step)}>
            Continue <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button variant="hero" onClick={publish}>
            <Save className="h-4 w-4" /> Publish path
          </Button>
        )}
      </div>

      {/* Library dialog */}
      <Dialog open={libraryOpen} onOpenChange={setLibraryOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Select from Library</DialogTitle>
            <DialogDescription>Bulk-add existing lessons, PDFs and quizzes to this path.</DialogDescription>
          </DialogHeader>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search library..."
                value={librarySearch}
                onChange={(e) => setLibrarySearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={libraryFilter} onValueChange={setLibraryFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                <SelectItem value="video">Videos</SelectItem>
                <SelectItem value="pdf">PDFs</SelectItem>
                <SelectItem value="quiz">Quizzes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="max-h-[360px] space-y-1.5 overflow-y-auto pr-1">
            {filteredLibrary.map((i) => {
              const Icon = typeIcon[i.type];
              const checked = !!libraryPicked[i.id];
              const already = lessons.some((l) => l.id === i.id);
              return (
                <label
                  key={i.id}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-lg border p-2.5 transition-base",
                    checked ? "border-primary bg-primary-soft/40" : "border-border hover:border-primary/40",
                    already && "opacity-50",
                  )}
                >
                  <Checkbox
                    checked={checked}
                    disabled={already}
                    onCheckedChange={(v) => setLibraryPicked({ ...libraryPicked, [i.id]: !!v })}
                  />
                  <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", typeColor[i.type])}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {i.title} {already && <span className="text-xs text-muted-foreground">(added)</span>}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {i.category} · {i.duration}
                    </p>
                  </div>
                </label>
              );
            })}
            {filteredLibrary.length === 0 && (
              <p className="py-8 text-center text-sm text-muted-foreground">No items match your filters.</p>
            )}
          </div>

          <DialogFooter className="flex-row items-center justify-between sm:justify-between">
            <p className="text-xs text-muted-foreground">{pickedCount} selected</p>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={() => setLibraryOpen(false)}>
                Cancel
              </Button>
              <Button variant="hero" disabled={pickedCount === 0} onClick={addPickedToPath}>
                <Plus className="h-4 w-4" /> Add {pickedCount > 0 ? pickedCount : ""}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const ReviewRow = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-lg border border-border bg-card p-3">
    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
    <p className="mt-1 truncate text-sm font-semibold">{value}</p>
  </div>
);

const UploadDropzone = ({
  icon: Icon,
  title,
  hint,
  fileName,
  accept,
  onChange,
}: {
  icon: typeof Upload;
  title: string;
  hint: string;
  fileName: string | null;
  accept: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => (
  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-secondary/40 p-8 text-center transition-base hover:border-primary/60 hover:bg-primary-soft/30">
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
      <Icon className="h-5 w-5" />
    </div>
    <p className="mt-3 font-display text-sm font-bold">{title}</p>
    <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    {fileName ? (
      <p className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-success-soft px-2 py-1 text-xs font-semibold text-success">
        <Check className="h-3 w-3" /> {fileName}
      </p>
    ) : (
      <p className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-card px-3 py-1.5 text-xs font-semibold">
        <Upload className="h-3.5 w-3.5" /> Choose file
      </p>
    )}
    <input type="file" accept={accept} className="sr-only" onChange={onChange} />
  </label>
);

export default LearningPathBuilder;
