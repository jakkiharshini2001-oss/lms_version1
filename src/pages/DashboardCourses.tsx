import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { courses } from "@/data/courses";

const DashboardCourses = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold">Courses</h1>
          <p className="mt-1 text-sm text-muted-foreground">All courses you've published.</p>
        </div>
        <Button variant="hero">
          <Plus className="h-4 w-4" /> Add Content
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
        <div className="relative min-w-[260px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search in your courses..." className="h-10 bg-background pl-9" />
        </div>
        <select className="h-10 rounded-lg border border-border bg-background px-3 text-sm font-medium">
          <option>Sort by Latest</option>
          <option>Most Popular</option>
        </select>
        <select className="h-10 rounded-lg border border-border bg-background px-3 text-sm font-medium">
          <option>All Category</option>
          <option>Development</option>
          <option>Design</option>
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {courses.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </div>
  );
};

export default DashboardCourses;
