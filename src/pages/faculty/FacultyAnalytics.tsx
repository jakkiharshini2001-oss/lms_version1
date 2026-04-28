import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { BookOpen, Users, ClipboardCheck, TrendingUp } from "lucide-react";

type AssignmentStat = {
  assignment_id: string;
  title: string;
  lecture_topic: string;
  course: string;
  total_enrolled: number;
  total_submissions: number;
  avg_marks: number;
  max_marks: number;
};

type SubmissionRow = {
  id: string;
  student_name: string;
  hall_ticket_no: string;
  assignment_title: string;
  marks: number;
  max_marks: number;
  submitted_at: string;
};

const FacultyAnalytics = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<AssignmentStat[]>([]);
  const [recent, setRecent] = useState<SubmissionRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      setLoading(true);
      const { data: s } = await supabase
        .from("faculty_assignment_stats")
        .select("*")
        .eq("faculty_id", user.id);
      setStats((s as AssignmentStat[]) ?? []);

      const { data: r } = await supabase
        .from("faculty_recent_submissions")
        .select("*")
        .eq("faculty_id", user.id)
        .order("submitted_at", { ascending: false })
        .limit(20);
      setRecent((r as SubmissionRow[]) ?? []);
      setLoading(false);
    })();
  }, [user]);

  const totalEnrolled = stats.reduce((a, b) => a + (b.total_enrolled || 0), 0);
  const totalSubmissions = stats.reduce((a, b) => a + (b.total_submissions || 0), 0);
  const avgMarks =
    stats.length > 0
      ? (stats.reduce((a, b) => a + (Number(b.avg_marks) || 0), 0) / stats.length).toFixed(1)
      : "—";

  const cards = [
    { label: "Lectures published", value: stats.length, icon: BookOpen, color: "text-primary", bg: "bg-primary-soft" },
    { label: "Total enrolled", value: totalEnrolled, icon: Users, color: "text-success", bg: "bg-success-soft" },
    { label: "Submissions", value: totalSubmissions, icon: ClipboardCheck, color: "text-warning", bg: "bg-warning-soft" },
    { label: "Avg. marks", value: avgMarks, icon: TrendingUp, color: "text-[hsl(265_75%_55%)]", bg: "bg-[hsl(265_90%_96%)]" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-extrabold">Performance analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track enrollment, submissions and marks across your {user?.department ?? ""} lectures.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.bg}`}>
              <c.icon className={`h-5 w-5 ${c.color}`} />
            </div>
            <p className="mt-4 font-display text-2xl font-extrabold">{c.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{c.label}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <h2 className="mb-4 font-display text-lg font-bold">Per-assignment breakdown</h2>
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading…</p>
        ) : stats.length === 0 ? (
          <p className="text-sm text-muted-foreground">No assignments yet. Publish a lecture with an MCQ assignment.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase text-muted-foreground">
                <tr className="border-b border-border">
                  <th className="py-2.5 pr-4">Course</th>
                  <th className="py-2.5 pr-4">Lecture</th>
                  <th className="py-2.5 pr-4">Assignment</th>
                  <th className="py-2.5 pr-4">Enrolled</th>
                  <th className="py-2.5 pr-4">Submitted</th>
                  <th className="py-2.5 pr-4">Avg / Max</th>
                </tr>
              </thead>
              <tbody>
                {stats.map((s) => (
                  <tr key={s.assignment_id} className="border-b border-border/60">
                    <td className="py-3 pr-4 font-medium">{s.course}</td>
                    <td className="py-3 pr-4">{s.lecture_topic}</td>
                    <td className="py-3 pr-4">{s.title}</td>
                    <td className="py-3 pr-4">{s.total_enrolled}</td>
                    <td className="py-3 pr-4">{s.total_submissions}</td>
                    <td className="py-3 pr-4 font-semibold">
                      {Number(s.avg_marks ?? 0).toFixed(1)} / {s.max_marks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <h2 className="mb-4 font-display text-lg font-bold">Recent submissions</h2>
        {recent.length === 0 ? (
          <p className="text-sm text-muted-foreground">No submissions yet.</p>
        ) : (
          <ul className="divide-y divide-border">
            {recent.map((r) => (
              <li key={r.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-semibold">{r.student_name} <span className="text-xs font-normal text-muted-foreground">({r.hall_ticket_no})</span></p>
                  <p className="text-xs text-muted-foreground">{r.assignment_title}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{r.marks} / {r.max_marks}</p>
                  <p className="text-[11px] text-muted-foreground">{new Date(r.submitted_at).toLocaleString()}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default FacultyAnalytics;
