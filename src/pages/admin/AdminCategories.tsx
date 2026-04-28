import { useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

type Cat = { name: string; courses: number; color: string };

const seed: Cat[] = [
  { name: "Development", courses: 124, color: "bg-primary-soft text-primary" },
  { name: "Design", courses: 86, color: "bg-[hsl(340_85%_96%)] text-[hsl(340_75%_55%)]" },
  { name: "Marketing", courses: 52, color: "bg-warning-soft text-warning" },
  { name: "Business", courses: 41, color: "bg-success-soft text-success" },
  { name: "Photography", courses: 23, color: "bg-accent-soft text-accent" },
  { name: "Music", courses: 18, color: "bg-[hsl(265_90%_96%)] text-[hsl(265_75%_55%)]" },
];

const AdminCategories = () => {
  const [cats, setCats] = useState<Cat[]>(seed);
  const [name, setName] = useState("");

  const add = () => {
    if (!name.trim()) return;
    setCats([{ name, courses: 0, color: "bg-primary-soft text-primary" }, ...cats]);
    setName("");
    toast.success("Category created");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold">Categories &amp; tags</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Organize the catalog with categories that students can filter by.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
        <div className="flex flex-wrap gap-2">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New category name..."
            className="h-11 max-w-xs"
            onKeyDown={(e) => e.key === "Enter" && add()}
          />
          <Button variant="hero" onClick={add}>
            <Plus className="h-4 w-4" /> Add category
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cats.map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between rounded-2xl border border-border bg-card p-5 shadow-card transition-base hover:shadow-elevated"
          >
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold ${c.color}`}>
                {c.name.charAt(0)}
              </div>
              <div>
                <p className="font-display text-base font-bold">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.courses} courses</p>
              </div>
            </div>
            <div className="flex gap-1">
              <button className="rounded-lg p-2 text-muted-foreground hover:bg-secondary">
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => setCats(cats.filter((x) => x.name !== c.name))}
                className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCategories;
