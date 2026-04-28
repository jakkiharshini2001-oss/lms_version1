import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { Plus, Trash2, Upload, Video, FileText, ClipboardList } from "lucide-react";

type MCQ = {
  question: string;
  options: [string, string, string, string];
  correct_index: 0 | 1 | 2 | 3;
};

const emptyMCQ = (): MCQ => ({ question: "", options: ["", "", "", ""], correct_index: 0 });

const FacultyUpload = () => {
  const { user } = useAuth();
  const [year, setYear] = useState<number>(1);
  const [semester, setSemester] = useState<number>(1);
  const [course, setCourse] = useState("");
  const [lectureNo, setLectureNo] = useState<number>(1);
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [video, setVideo] = useState<File | null>(null);
  const [notes, setNotes] = useState<File | null>(null);
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [mcqs, setMcqs] = useState<MCQ[]>([emptyMCQ()]);
  const [submitting, setSubmitting] = useState(false);

  const updateMCQ = (i: number, patch: Partial<MCQ>) =>
    setMcqs((prev) => prev.map((m, idx) => (idx === i ? { ...m, ...patch } : m)));

  const updateOption = (i: number, oi: number, val: string) =>
    setMcqs((prev) =>
      prev.map((m, idx) => {
        if (idx !== i) return m;
        const opts = [...m.options] as MCQ["options"];
        opts[oi] = val;
        return { ...m, options: opts };
      }),
    );

  const uploadFile = async (bucket: string, file: File, path: string) => {
    const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: true });
    if (error) throw error;
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!video || !notes) {
      toast({ title: "Missing files", description: "Upload both lecture video and notes.", variant: "destructive" });
      return;
    }
    if (mcqs.some((m) => !m.question.trim() || m.options.some((o) => !o.trim()))) {
      toast({ title: "Incomplete MCQs", description: "Fill in every question and all 4 options.", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const base = `${user.id}/${Date.now()}`;
      const videoUrl = await uploadFile("lecture-videos", video, `${base}/${video.name}`);
      const notesUrl = await uploadFile("lecture-notes", notes, `${base}/${notes.name}`);

      const { data: lecture, error: lErr } = await supabase
        .from("lectures")
        .insert({
          faculty_id: user.id,
          year,
          semester,
          course,
          lecture_no: lectureNo,
          topic,
          description,
          video_url: videoUrl,
          notes_url: notesUrl,
        })
        .select("id")
        .single();
      if (lErr) throw lErr;

      const { data: assignment, error: aErr } = await supabase
        .from("assignments")
        .insert({
          lecture_id: lecture.id,
          faculty_id: user.id,
          title: assignmentTitle || `${topic} – Quiz`,
        })
        .select("id")
        .single();
      if (aErr) throw aErr;

      const rows = mcqs.map((m, idx) => ({
        assignment_id: assignment.id,
        position: idx + 1,
        question: m.question,
        option_a: m.options[0],
        option_b: m.options[1],
        option_c: m.options[2],
        option_d: m.options[3],
        correct_index: m.correct_index,
      }));
      const { error: qErr } = await supabase.from("assignment_questions").insert(rows);
      if (qErr) throw qErr;

      toast({ title: "Lecture published", description: "Students in your department can now access it." });
      setTopic(""); setDescription(""); setLectureNo((n) => n + 1);
      setVideo(null); setNotes(null); setAssignmentTitle("");
      setMcqs([emptyMCQ()]);
    } catch (err: any) {
      toast({ title: "Upload failed", description: err.message ?? String(err), variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold">Upload lecture</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Department <span className="font-semibold text-foreground">{user?.department ?? "—"}</span> · materials auto-route to matching students.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Lecture meta */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
            <Video className="h-5 w-5 text-primary" /> Lecture details
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Year</Label>
              <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm">
                {[1, 2, 3, 4].map((y) => <option key={y} value={y}>Year {y}</option>)}
              </select>
            </div>
            <div>
              <Label>Semester</Label>
              <select value={semester} onChange={(e) => setSemester(Number(e.target.value))} className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => <option key={s} value={s}>Semester {s}</option>)}
              </select>
            </div>
            <div>
              <Label>Course / Subject</Label>
              <Input value={course} onChange={(e) => setCourse(e.target.value)} placeholder="e.g. Data Structures" required />
            </div>
            <div>
              <Label>Lecture number</Label>
              <Input type="number" min={1} value={lectureNo} onChange={(e) => setLectureNo(Number(e.target.value))} required />
            </div>
            <div className="sm:col-span-2">
              <Label>Topic</Label>
              <Input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Binary Search Trees" required />
            </div>
            <div className="sm:col-span-2">
              <Label>Description</Label>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Brief summary for students" />
            </div>
          </div>
        </section>

        {/* Files */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
            <FileText className="h-5 w-5 text-primary" /> Materials
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Lecture video</Label>
              <Input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files?.[0] ?? null)} required />
              {video && <p className="mt-1 text-xs text-muted-foreground">{video.name}</p>}
            </div>
            <div>
              <Label>Lecture notes (PDF)</Label>
              <Input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx" onChange={(e) => setNotes(e.target.files?.[0] ?? null)} required />
              {notes && <p className="mt-1 text-xs text-muted-foreground">{notes.name}</p>}
            </div>
          </div>
        </section>

        {/* MCQ Assignment */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <ClipboardList className="h-5 w-5 text-primary" /> MCQ assignment
            </h2>
            <Button type="button" variant="outline" size="sm" onClick={() => setMcqs((p) => [...p, emptyMCQ()])}>
              <Plus className="h-4 w-4" /> Add question
            </Button>
          </div>

          <div className="mb-5">
            <Label>Assignment title (optional)</Label>
            <Input value={assignmentTitle} onChange={(e) => setAssignmentTitle(e.target.value)} placeholder="Defaults to lecture topic" />
          </div>

          <div className="space-y-5">
            {mcqs.map((m, i) => (
              <div key={i} className="rounded-xl border border-border bg-secondary/30 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-foreground">QUESTION {i + 1}</span>
                  {mcqs.length > 1 && (
                    <button type="button" onClick={() => setMcqs((p) => p.filter((_, idx) => idx !== i))} className="text-destructive hover:opacity-70">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <Textarea value={m.question} onChange={(e) => updateMCQ(i, { question: e.target.value })} placeholder="Question" rows={2} className="mb-3" />
                <div className="grid gap-2 sm:grid-cols-2">
                  {m.options.map((opt, oi) => (
                    <label key={oi} className={`flex items-center gap-2 rounded-lg border p-2.5 text-sm ${m.correct_index === oi ? "border-success bg-success-soft" : "border-border bg-background"}`}>
                      <input type="radio" name={`correct-${i}`} checked={m.correct_index === oi} onChange={() => updateMCQ(i, { correct_index: oi as 0 | 1 | 2 | 3 })} />
                      <span className="font-bold">{String.fromCharCode(65 + oi)}.</span>
                      <input value={opt} onChange={(e) => updateOption(i, oi, e.target.value)} placeholder={`Option ${String.fromCharCode(65 + oi)}`} className="flex-1 bg-transparent outline-none" />
                    </label>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">Select the radio for the correct answer (master key — hidden from students).</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex justify-end">
          <Button type="submit" variant="hero" size="lg" disabled={submitting}>
            <Upload className="h-4 w-4" />
            {submitting ? "Publishing..." : "Publish lecture"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default FacultyUpload;
