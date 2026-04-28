import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  GripVertical,
  Video,
  FileText,
  ClipboardList,
  Megaphone,
  Trash2,
  Send,
  Save,
  Upload,
  Calendar,
  Pin,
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
import { Switch } from "@/components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

type ItemType = "video" | "pdf" | "assignment";

type Item = {
  id: string;
  type: ItemType;
  title: string;
  meta: string;
};

type Module = {
  id: string;
  title: string;
  items: Item[];
};

const seedModules: Module[] = [
  {
    id: "m1",
    title: "Module 1 · Foundations",
    items: [
      { id: "i1", type: "video", title: "Welcome & overview", meta: "4:20" },
      { id: "i2", type: "pdf", title: "Course handbook", meta: "12 pages" },
    ],
  },
  {
    id: "m2",
    title: "Module 2 · Building blocks",
    items: [
      { id: "i3", type: "video", title: "Components & props", meta: "18:05" },
      { id: "i4", type: "assignment", title: "Build your first card", meta: "Due in 7 days" },
    ],
  },
];

const typeIcon = { video: Video, pdf: FileText, assignment: ClipboardList } as const;
const typeColor: Record<ItemType, string> = {
  video: "bg-primary-soft text-primary",
  pdf: "bg-warning-soft text-warning",
  assignment: "bg-success-soft text-success",
};

type Announcement = {
  id: string;
  title: string;
  body: string;
  pinned: boolean;
  audience: string;
  date: string;
};

const seedAnnouncements: Announcement[] = [
  {
    id: "a1",
    title: "New module published 🎉",
    body: "Module 3 on State Management is live with 6 new lessons and a graded quiz.",
    pinned: true,
    audience: "All cohorts",
    date: "Today",
  },
  {
    id: "a2",
    title: "Live Q&A this Friday",
    body: "Bring your questions to our weekly office hours session at 4pm UTC.",
    pinned: false,
    audience: "Cohort A · B",
    date: "2 days ago",
  },
];

const TeacherContent = () => {
  const [modules, setModules] = useState<Module[]>(seedModules);
  const [announcements, setAnnouncements] = useState<Announcement[]>(seedAnnouncements);

  // composer
  const [annTitle, setAnnTitle] = useState("");
  const [annBody, setAnnBody] = useState("");
  const [annAudience, setAnnAudience] = useState("All cohorts");
  const [annPinned, setAnnPinned] = useState(false);

  const addModule = () => {
    setModules([
      ...modules,
      { id: crypto.randomUUID(), title: `Module ${modules.length + 1} · Untitled`, items: [] },
    ]);
  };

  const renameModule = (id: string, title: string) =>
    setModules((prev) => prev.map((m) => (m.id === id ? { ...m, title } : m)));

  const removeModule = (id: string) =>
    setModules((prev) => prev.filter((m) => m.id !== id));

  const addItem = (moduleId: string, type: ItemType) => {
    const fallback = {
      video: { title: "New video lesson", meta: "0:00" },
      pdf: { title: "New PDF resource", meta: "—" },
      assignment: { title: "New assignment", meta: "Due in 7 days" },
    } as const;
    setModules((prev) =>
      prev.map((m) =>
        m.id === moduleId
          ? {
              ...m,
              items: [
                ...m.items,
                { id: crypto.randomUUID(), type, ...fallback[type] },
              ],
            }
          : m,
      ),
    );
  };

  const removeItem = (moduleId: string, itemId: string) =>
    setModules((prev) =>
      prev.map((m) => (m.id === moduleId ? { ...m, items: m.items.filter((i) => i.id !== itemId) } : m)),
    );

  const publishAnnouncement = () => {
    if (!annTitle.trim()) {
      toast({ title: "Title required", description: "Add a title for your announcement." });
      return;
    }
    setAnnouncements([
      {
        id: crypto.randomUUID(),
        title: annTitle,
        body: annBody,
        audience: annAudience,
        pinned: annPinned,
        date: "Just now",
      },
      ...announcements,
    ]);
    setAnnTitle("");
    setAnnBody("");
    setAnnPinned(false);
    toast({ title: "Announcement published", description: "Sent to learners in audience." });
  };

  const togglePin = (id: string) =>
    setAnnouncements((prev) => prev.map((a) => (a.id === id ? { ...a, pinned: !a.pinned } : a)));

  const removeAnn = (id: string) =>
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));

  return (
    <div className="space-y-6">
      <div>
        <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to dashboard
        </Link>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-extrabold">Course content suite</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Organise modules, upload media, set assignments and broadcast announcements.
            </p>
          </div>
          <Button variant="hero" onClick={() => toast({ title: "Course saved" })}>
            <Save className="h-4 w-4" /> Save course
          </Button>
        </div>
      </div>

      <Tabs defaultValue="modules">
        <TabsList>
          <TabsTrigger value="modules">Modules & lessons</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
        </TabsList>

        {/* Modules */}
        <TabsContent value="modules" className="mt-5 space-y-4">
          {modules.map((m) => (
            <Card key={m.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <button className="text-muted-foreground" aria-label="Reorder">
                    <GripVertical className="h-4 w-4" />
                  </button>
                  <Input
                    value={m.title}
                    onChange={(e) => renameModule(m.id, e.target.value)}
                    className="h-9 max-w-md border-0 bg-transparent px-0 font-display text-base font-bold focus-visible:bg-secondary/40 focus-visible:px-2"
                  />
                  <Badge variant="secondary" className="ml-auto">
                    {m.items.length} item{m.items.length === 1 ? "" : "s"}
                  </Badge>
                  <Button size="sm" variant="ghost" onClick={() => removeModule(m.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {m.items.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-border bg-secondary/30 p-4 text-center text-xs text-muted-foreground">
                    No items yet. Add a video, PDF or assignment below.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {m.items.map((it) => {
                      const Icon = typeIcon[it.type];
                      return (
                        <li
                          key={it.id}
                          className="flex items-center gap-3 rounded-lg border border-border bg-card p-2.5"
                        >
                          <GripVertical className="h-3.5 w-3.5 text-muted-foreground" />
                          <div className={cn("flex h-8 w-8 items-center justify-center rounded-md", typeColor[it.type])}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <Input
                            defaultValue={it.title}
                            className="h-8 flex-1 border-0 bg-transparent px-1 text-sm font-semibold focus-visible:bg-secondary/40"
                          />
                          <span className="text-xs text-muted-foreground">{it.meta}</span>
                          <Button size="sm" variant="ghost">
                            <Upload className="h-3.5 w-3.5" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => removeItem(m.id, it.id)}>
                            <Trash2 className="h-3.5 w-3.5 text-destructive" />
                          </Button>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <Separator className="my-3" />
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => addItem(m.id, "video")}>
                    <Video className="h-3.5 w-3.5" /> Video
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => addItem(m.id, "pdf")}>
                    <FileText className="h-3.5 w-3.5" /> PDF
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => addItem(m.id, "assignment")}>
                    <ClipboardList className="h-3.5 w-3.5" /> Assignment
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          <Button variant="hero" className="w-full" onClick={addModule}>
            <Plus className="h-4 w-4" /> Add module
          </Button>
        </TabsContent>

        {/* Assignments */}
        <TabsContent value="assignments" className="mt-5 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create assignment</CardTitle>
              <CardDescription>Set the brief, due date and grading method.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="atitle">Title</Label>
                <Input id="atitle" placeholder="e.g. Build a responsive landing page" className="mt-1.5" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="abrief">Brief</Label>
                <Textarea id="abrief" rows={4} placeholder="Describe what learners must submit..." className="mt-1.5" />
              </div>
              <div>
                <Label>Due date</Label>
                <div className="relative mt-1.5">
                  <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input type="date" className="pl-9" />
                </div>
              </div>
              <div>
                <Label>Grading</Label>
                <Select defaultValue="rubric">
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rubric">Rubric</SelectItem>
                    <SelectItem value="pass">Pass / fail</SelectItem>
                    <SelectItem value="auto">Auto-graded</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <Button variant="hero" onClick={() => toast({ title: "Assignment created" })}>
                  <Plus className="h-4 w-4" /> Create assignment
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Announcements */}
        <TabsContent value="announcements" className="mt-5 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>
                <span className="inline-flex items-center gap-2">
                  <Megaphone className="h-4 w-4" /> Compose announcement
                </span>
              </CardTitle>
              <CardDescription>Broadcast updates, schedules and reminders to your learners.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="anntitle">Title</Label>
                <Input id="anntitle" value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} placeholder="What's the news?" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="annbody">Message</Label>
                <Textarea id="annbody" value={annBody} onChange={(e) => setAnnBody(e.target.value)} rows={4} placeholder="Add details for your learners..." className="mt-1.5" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>Audience</Label>
                  <Select value={annAudience} onValueChange={setAnnAudience}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All cohorts">All cohorts</SelectItem>
                      <SelectItem value="Cohort A">Cohort A</SelectItem>
                      <SelectItem value="Cohort B">Cohort B</SelectItem>
                      <SelectItem value="Cohort C">Cohort C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end justify-between rounded-lg border border-border bg-secondary/40 px-4 py-2.5">
                  <div>
                    <p className="text-sm font-semibold">Pin to top</p>
                    <p className="text-xs text-muted-foreground">Highlight on learner dashboards.</p>
                  </div>
                  <Switch checked={annPinned} onCheckedChange={setAnnPinned} />
                </div>
              </div>
              <div className="flex justify-end">
                <Button variant="hero" onClick={publishAnnouncement}>
                  <Send className="h-4 w-4" /> Publish
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Recent announcements
            </p>
            {announcements.map((a) => (
              <Card key={a.id} className={cn(a.pinned && "border-primary/40 bg-primary-soft/20")}>
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Megaphone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base font-bold">{a.title}</h3>
                      {a.pinned && (
                        <Badge variant="secondary" className="text-[10px]">
                          <Pin className="mr-1 h-2.5 w-2.5" /> Pinned
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
                    <p className="mt-2 text-[11px] text-muted-foreground">
                      {a.audience} · {a.date}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <Button size="sm" variant="ghost" onClick={() => togglePin(a.id)}>
                      <Pin className="h-3.5 w-3.5" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => removeAnn(a.id)}>
                      <Trash2 className="h-3.5 w-3.5 text-destructive" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeacherContent;
