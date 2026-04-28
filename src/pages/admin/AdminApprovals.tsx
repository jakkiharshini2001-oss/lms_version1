import { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Item = {
  id: string;
  type: "Educator" | "Course";
  title: string;
  by: string;
  date: string;
};

const seed: Item[] = [
  { id: "1", type: "Educator", title: "David Park · Cloud Architect", by: "david@aws.dev", date: "Apr 24" },
  { id: "2", type: "Course", title: "Modern React with TypeScript", by: "Amelia Carter", date: "Apr 24" },
  { id: "3", type: "Educator", title: "Maria Lopez · Senior Designer", by: "maria@design.co", date: "Apr 23" },
  { id: "4", type: "Course", title: "Advanced UX Patterns 2026", by: "Maria Lopez", date: "Apr 22" },
];

const AdminApprovals = () => {
  const [items, setItems] = useState(seed);

  const act = (id: string, decision: "approve" | "reject") => {
    setItems(items.filter((i) => i.id !== id));
    toast.success(decision === "approve" ? "Approved" : "Rejected");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold">Approvals queue</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review pending educator applications and course submissions.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center shadow-card">
          <p className="font-display text-lg font-semibold">All caught up 🎉</p>
          <p className="mt-1 text-sm text-muted-foreground">No items waiting for review.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((i) => (
            <li
              key={i.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-card"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold uppercase ${
                    i.type === "Educator" ? "bg-primary-soft text-primary" : "bg-success-soft text-success"
                  }`}
                >
                  {i.type}
                </span>
                <div>
                  <p className="font-display font-bold">{i.title}</p>
                  <p className="text-xs text-muted-foreground">
                    Submitted by {i.by} · {i.date}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => act(i.id, "reject")}>
                  <X className="h-4 w-4" /> Reject
                </Button>
                <Button variant="hero" size="sm" onClick={() => act(i.id, "approve")}>
                  <Check className="h-4 w-4" /> Approve
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminApprovals;
