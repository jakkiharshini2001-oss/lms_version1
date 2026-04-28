import { useState } from "react";
import { Save, Globe, Mail, ShieldCheck, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const sections = [
  { id: "general", label: "General", icon: Globe },
  { id: "email", label: "Email", icon: Mail },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "branding", label: "Branding", icon: Palette },
];

const AdminSettings = () => {
  const [active, setActive] = useState("general");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold">Platform settings</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Configure how LMS behaves for every user on the platform.
          </p>
        </div>
        <Button variant="hero" onClick={() => toast.success("Settings saved")}>
          <Save className="h-4 w-4" /> Save changes
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside className="space-y-1">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-base ${
                active === s.id
                  ? "bg-primary-soft text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <s.icon className="h-4 w-4" />
              {s.label}
            </button>
          ))}
        </aside>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          {active === "general" && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold">General</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="site">Platform name</Label>
                  <Input id="site" defaultValue="LMS" className="h-11" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="domain">Domain</Label>
                  <Input id="domain" defaultValue="LMS.io" className="h-11" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="tagline">Tagline</Label>
                <Input id="tagline" defaultValue="Learn anything. Teach everything." className="h-11" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="about">About</Label>
                <Textarea id="about" rows={4} defaultValue="The all-in-one learning platform where educators publish premium courses and students learn at their own pace." />
              </div>
            </div>
          )}
          {active === "email" && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold">Email</h3>
              <div className="space-y-1.5">
                <Label htmlFor="from">From address</Label>
                <Input id="from" type="email" defaultValue="hello@LMS.io" className="h-11" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reply">Reply-to</Label>
                <Input id="reply" type="email" defaultValue="support@LMS.io" className="h-11" />
              </div>
            </div>
          )}
          {active === "security" && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold">Security</h3>
              {[
                { t: "Require email verification", d: "Force every new user to verify their email." },
                { t: "Two-factor authentication", d: "Allow users to add 2FA from their account settings." },
                { t: "Force HTTPS", d: "Redirect all traffic to the secure HTTPS endpoint." },
              ].map((o) => (
                <label key={o.t} className="flex items-center justify-between rounded-xl border border-border p-4">
                  <div>
                    <p className="font-semibold">{o.t}</p>
                    <p className="text-xs text-muted-foreground">{o.d}</p>
                  </div>
                  <input type="checkbox" defaultChecked className="h-5 w-9 cursor-pointer accent-primary" />
                </label>
              ))}
            </div>
          )}
          {active === "branding" && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold">Branding</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Primary color</Label>
                  <div className="flex h-11 items-center gap-3 rounded-lg border border-border px-3">
                    <span className="h-6 w-6 rounded-md bg-primary" />
                    <span className="text-sm">hsl(245 75% 60%)</span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Accent color</Label>
                  <div className="flex h-11 items-center gap-3 rounded-lg border border-border px-3">
                    <span className="h-6 w-6 rounded-md bg-accent" />
                    <span className="text-sm">hsl(32 95% 60%)</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
