import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, Video, Plus, Trash2, Image as ImageIcon, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/AuthContext";
import { useUploadedCourses, UploadedLesson } from "@/context/CoursesContext";
import { toast } from "sonner";

const UploadCourse = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addCourse } = useUploadedCourses();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Development");
  const [level, setLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [price, setPrice] = useState("19");
  const [thumbnail, setThumbnail] = useState<string | undefined>();
  const [lessons, setLessons] = useState<UploadedLesson[]>([]);

  const onThumb = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setThumbnail(String(reader.result));
    reader.readAsDataURL(f);
  };

  const onAddLesson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const next: UploadedLesson[] = files.map((f, i) => ({
      id: crypto.randomUUID(),
      title: f.name.replace(/\.[^/.]+$/, "") || `Lesson ${lessons.length + i + 1}`,
      videoName: f.name,
      duration: `${5 + Math.floor(Math.random() * 25)} min`,
    }));
    setLessons([...lessons, ...next]);
    e.target.value = "";
  };

  const removeLesson = (id: string) => setLessons(lessons.filter((l) => l.id !== id));

  const onSubmit = (status: "draft" | "published") => {
    if (!title.trim()) {
      toast.error("Please add a course title.");
      return;
    }
    addCourse({
      title,
      description,
      category,
      level,
      price: Number(price) || 0,
      thumbnail,
      lessons,
      createdBy: user?.name ?? "Educator",
      status,
    });
    toast.success(status === "published" ? "Course published!" : "Draft saved.");
    navigate("/dashboard/courses");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="font-display text-2xl font-extrabold sm:text-3xl">Upload a new course</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Add lectures, set a price, and publish to your students.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onSubmit("draft")}>Save draft</Button>
          <Button variant="hero" onClick={() => onSubmit("published")}>
            <Upload className="h-4 w-4" />
            Publish
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="mb-4 font-display text-lg font-bold">Course details</h2>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="title">Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Modern React with TypeScript" className="h-11" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="desc">Description</Label>
                <Textarea id="desc" rows={5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Tell students what they'll learn, who it's for, and required prerequisites." />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label>Category</Label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm">
                    <option>Development</option>
                    <option>Design</option>
                    <option>Marketing</option>
                    <option>Business</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label>Level</Label>
                  <select value={level} onChange={(e) => setLevel(e.target.value as typeof level)} className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm">
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="price">Price (USD)</Label>
                  <Input id="price" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} className="h-11" />
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold">Lectures & videos</h2>
                <p className="text-sm text-muted-foreground">Upload video files for each lesson.</p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-base hover:opacity-90">
                <Plus className="h-4 w-4" />
                Add videos
                <input type="file" accept="video/*" multiple className="hidden" onChange={onAddLesson} />
              </label>
            </div>

            {lessons.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-12 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Video className="h-5 w-5" />
                </div>
                <p className="mt-3 font-medium">No lectures yet</p>
                <p className="mt-1 text-sm text-muted-foreground">Click "Add videos" to upload your first lesson.</p>
              </div>
            ) : (
              <ul className="divide-y divide-border">
                {lessons.map((l, i) => (
                  <li key={l.id} className="flex items-center gap-3 py-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-xs font-bold text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <input
                        value={l.title}
                        onChange={(e) =>
                          setLessons(lessons.map((x) => (x.id === l.id ? { ...x, title: e.target.value } : x)))
                        }
                        className="w-full bg-transparent text-sm font-semibold focus:outline-none"
                      />
                      <p className="truncate text-xs text-muted-foreground">{l.videoName} · {l.duration}</p>
                    </div>
                    <button
                      onClick={() => removeLesson(l.id)}
                      className="rounded-lg p-2 text-muted-foreground transition-base hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="mb-4 font-display text-lg font-bold">Thumbnail</h2>
            <label className="block cursor-pointer">
              <input type="file" accept="image/*" className="hidden" onChange={onThumb} />
              {thumbnail ? (
                <img src={thumbnail} alt="Course thumbnail" className="aspect-video w-full rounded-xl object-cover" />
              ) : (
                <div className="flex aspect-video flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-secondary/40 text-muted-foreground">
                  <ImageIcon className="h-6 w-6" />
                  <p className="mt-2 text-xs font-medium">Click to upload</p>
                  <p className="text-[11px]">PNG, JPG up to 5MB</p>
                </div>
              )}
            </label>
          </section>

          <section className="rounded-2xl border border-border bg-gradient-primary p-6 text-primary-foreground shadow-elevated">
            <h3 className="font-display text-lg font-bold">Publishing tips</h3>
            <ul className="mt-3 space-y-2 text-sm text-primary-foreground/90">
              <li>• Use clear, action-driven lesson titles.</li>
              <li>• Aim for 5–15 minutes per video lecture.</li>
              <li>• Add a strong thumbnail to boost enrollments.</li>
              <li>• Set fair pricing — Educator Pro pays 85%.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default UploadCourse;
