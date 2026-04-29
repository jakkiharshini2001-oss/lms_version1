import { useParams, Link, Navigate } from "react-router-dom";
import { useState } from "react";
import { ChevronLeft, PlayCircle, CheckCircle2, FileText, MessageCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { courses } from "@/data/courses";
import { useAuth } from "@/context/AuthContext";

const lessons = [
  { id: "l1", title: "Welcome & course overview", duration: "4 min" },
  { id: "l2", title: "Setting up your environment", duration: "8 min" },
  { id: "l3", title: "Fundamentals deep dive", duration: "14 min" },
  { id: "l4", title: "Hands-on workshop", duration: "22 min" },
  { id: "l5", title: "Common pitfalls", duration: "11 min" },
  { id: "l6", title: "Architecture walkthrough", duration: "18 min" },
  { id: "l7", title: "Building the UI", duration: "26 min" },
  { id: "l8", title: "Shipping & deploying", duration: "15 min" },
];

const VIDEO_EMBED_URL = "https://drive.google.com/file/d/1OfqisIrun0kKJNNmy5Gve-pAqUOejHxj/preview";

const Learn = () => {
  const { user } = useAuth();
  const { id } = useParams();
  const [active, setActive] = useState("l1");
  const [completed, setCompleted] = useState<string[]>(["l1"]);

  if (!user) return <Navigate to="/login" replace />;

  const course = courses.find((c) => c.id === id) ?? courses[0];
  const current = lessons.find((l) => l.id === active) ?? lessons[0];
  const progress = Math.round((completed.length / lessons.length) * 100);
  const embeddedSrc = VIDEO_EMBED_URL;

  const toggleComplete = () => {
    setCompleted((c) => (c.includes(active) ? c.filter((x) => x !== active) : [...c, active]));
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to={`/courses/${course.id}`}>
              <ChevronLeft className="h-4 w-4" /> Back
            </Link>
          </Button>
          <div className="hidden sm:block">
            <p className="line-clamp-1 font-display text-sm font-bold">{course.title}</p>
            <p className="text-xs text-muted-foreground">{course.instructor}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <div className="h-1.5 w-32 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-gradient-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-semibold">{progress}%</span>
          </div>

          <Button
            variant={completed.includes(active) ? "outline" : "hero"}
            size="sm"
            onClick={toggleComplete}
          >
            <CheckCircle2 className="h-4 w-4" />
            {completed.includes(active) ? "Completed" : "Mark complete"}
          </Button>
        </div>
      </header>

      <div className="grid lg:grid-cols-[1fr_340px]">
        <main className="p-4 sm:p-6 lg:p-8">
          
          {/* Player */}
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-foreground shadow-elevated">
            {embeddedSrc ? (
              <iframe
                src={embeddedSrc}
                title={current.title}
                className="h-full w-full"
                allow="autoplay; fullscreen; encrypted-media"
                allowFullScreen
              />
            ) : (
              <>
                <img src={course.image} alt={current.title} className="h-full w-full object-cover opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="flex h-16 w-16 items-center justify-center rounded-full bg-card/95 text-primary shadow-elevated hover:scale-105">
                    <PlayCircle className="h-10 w-10" />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Lesson Info */}
          <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-primary">
                  Lesson {lessons.findIndex((l) => l.id === active) + 1} of {lessons.length}
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold">{current.title}</h1>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4" /> Materials
                </Button>
                <Button variant="outline" size="sm">
                  <MessageCircle className="h-4 w-4" /> Discussion
                </Button>
              </div>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              In this lesson, you'll explore the foundations behind {course.title}. Watch the video,
              take the quiz at the end, and download the resources to reinforce what you've learned.
            </p>
          </div>
        </main>

        {/* Sidebar */}
        <aside className="border-t border-border bg-card lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:border-l lg:border-t-0">
          <div className="border-b border-border p-4">
            <p className="font-display text-sm font-bold">Course content</p>
            <p className="text-xs text-muted-foreground">
              {completed.length} / {lessons.length} lessons completed
            </p>
          </div>

          <ul className="divide-y divide-border">
            {lessons.map((l, i) => {
              const isActive = l.id === active;
              const isDone = completed.includes(l.id);

              return (
                <li key={l.id}>
                  <button
                    onClick={() => setActive(l.id)}
                    className={`flex w-full items-start gap-3 px-4 py-3.5 text-left text-sm ${
                      isActive ? "bg-primary-soft" : "hover:bg-secondary/60"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                        isDone
                          ? "bg-success text-primary-foreground"
                          : isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : i + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className={`${isActive ? "font-bold text-primary" : "font-medium"}`}>
                        {l.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {l.duration}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default Learn;