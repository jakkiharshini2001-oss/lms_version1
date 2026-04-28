import { useState } from "react";
import { Search, MoreVertical, UserPlus, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Row = {
  name: string;
  email: string;
  role: "student" | "educator" | "admin";
  status: "active" | "pending" | "suspended";
  joined: string;
};

const seed: Row[] = [
  { name: "Amelia Carter", email: "amelia@LMS.io", role: "educator", status: "active", joined: "Mar 12, 2026" },
  { name: "David Henriksen", email: "david@cloud.dev", role: "educator", status: "active", joined: "Feb 02, 2026" },
  { name: "Kenji Tanaka", email: "kenji@gmail.com", role: "student", status: "active", joined: "Apr 18, 2026" },
  { name: "Maria Lopez", email: "maria@design.co", role: "educator", status: "pending", joined: "Apr 22, 2026" },
  { name: "Joeddy Moody", email: "joeddy@hotmail.com", role: "student", status: "active", joined: "Jan 09, 2026" },
  { name: "Robert Martin", email: "robert@aws.dev", role: "educator", status: "suspended", joined: "Nov 30, 2025" },
  { name: "Andrea Yates", email: "andrea@sql.io", role: "educator", status: "active", joined: "Oct 11, 2025" },
  { name: "System Admin", email: "admin@LMS.io", role: "admin", status: "active", joined: "Jan 01, 2024" },
];

const roleStyles: Record<Row["role"], string> = {
  student: "bg-primary-soft text-primary",
  educator: "bg-success-soft text-success",
  admin: "bg-destructive/10 text-destructive",
};

const statusStyles: Record<Row["status"], string> = {
  active: "bg-success-soft text-success",
  pending: "bg-warning-soft text-warning",
  suspended: "bg-destructive/10 text-destructive",
};

const AdminUsers = () => {
  const [q, setQ] = useState("");
  const [role, setRole] = useState<"all" | Row["role"]>("all");

  const rows = seed.filter(
    (r) =>
      (role === "all" || r.role === role) &&
      (q === "" || r.name.toLowerCase().includes(q.toLowerCase()) || r.email.includes(q.toLowerCase())),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold">User management</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View, filter, and manage every user on the platform.
          </p>
        </div>
        <Button variant="hero">
          <UserPlus className="h-4 w-4" /> Invite user
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
        <div className="relative min-w-[260px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search users by name or email..."
            className="h-10 bg-background pl-9"
          />
        </div>
        {(["all", "student", "educator", "admin"] as const).map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-base ${
              role === r
                ? "bg-foreground text-background"
                : "border border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {r === "all" ? "All roles" : `${r}s`}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3.5">User</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Joined</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((r) => (
                <tr key={r.email} className="transition-base hover:bg-secondary/40">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-xs font-bold text-primary-foreground">
                        {r.name.split(" ").map((p) => p[0]).join("")}
                      </div>
                      <div>
                        <p className="font-semibold">{r.name}</p>
                        <p className="text-xs text-muted-foreground">{r.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`rounded-md px-2 py-1 text-[11px] font-semibold capitalize ${roleStyles[r.role]}`}>
                      {r.role}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`rounded-md px-2 py-1 text-[11px] font-semibold capitalize ${statusStyles[r.status]}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{r.joined}</td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex justify-end gap-1.5">
                      <Button variant="ghost" size="sm">
                        <ShieldCheck className="h-3.5 w-3.5" /> Manage
                      </Button>
                      <button className="rounded-lg p-2 text-muted-foreground hover:bg-secondary">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-border px-5 py-3 text-xs text-muted-foreground">
          <p>
            Showing <span className="font-semibold text-foreground">{rows.length}</span> of {seed.length} users
          </p>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>Prev</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
