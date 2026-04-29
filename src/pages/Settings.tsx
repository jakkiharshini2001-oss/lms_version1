import { useState, useEffect } from "react";
import { useAuth, DEPARTMENTS, Department } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Save, User, Building, BookOpen, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const Settings = () => {
  const { user, refreshProfile } = useAuth();
  
  const [name, setName] = useState("");
  const [department, setDepartment] = useState<Department | "">("");
  const [year, setYear] = useState("");
  const [semester, setSemester] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setDepartment(user.department || "");
      if (user.role === "student") {
        setYear(user.year ? String(user.year) : "");
        setSemester(user.semester ? String(user.semester) : "");
      }
    }
  }, [user]);

  const handleYearChange = (val: string) => {
    setYear(val);
    // Reset semester when year changes (unless going to 1st year which has no distinct semesters in our UI)
    if (val === "1") setSemester("1");
    else setSemester("");
  };

  const getSemesterOptions = (y: string) => {
    switch (y) {
      case "2": return [{ label: "2-1", value: "3" }, { label: "2-2", value: "4" }];
      case "3": return [{ label: "3-1", value: "5" }, { label: "3-2", value: "6" }];
      case "4": return [{ label: "4-1", value: "7" }, { label: "4-2", value: "8" }];
      default: return [];
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setSaving(true);
    try {
      if (user.role === "student") {
        const { error } = await supabase
          .from("students")
          .update({
            student_name: name,
            department: department as Department,
            year: year ? parseInt(year) : null,
            semester: semester ? parseInt(semester) : null,
          })
          .eq("id", user.id);
          
        if (error) throw error;
      } else if (user.role === "faculty") {
        const { error } = await supabase
          .from("faculty")
          .update({
            faculty_name: name,
            department: department as Department,
          })
          .eq("id", user.id);
          
        if (error) throw error;
      }
      
      await refreshProfile();
      toast.success("Profile updated successfully!");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (!user || user.role === "admin") {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-muted-foreground">Settings are not available for this account type.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-foreground">Account Settings</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage your personal profile and academic details.
        </p>
      </div>

      <Reveal>
        <div className="rounded-2xl border border-border bg-card shadow-sm">
          <div className="border-b border-border px-6 py-4">
            <h2 className="font-semibold text-foreground">Profile Information</h2>
          </div>
          
          <form onSubmit={onSubmit} className="space-y-6 p-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input 
                id="email" 
                value={user.email} 
                disabled 
                className="bg-secondary/50 text-muted-foreground" 
              />
              <p className="text-[11px] text-muted-foreground">Your email address cannot be changed.</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input 
                  id="name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10" 
                  required 
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Select value={department} onValueChange={(val) => setDepartment(val as Department)} required>
                  <SelectTrigger id="department" className="pl-10">
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPARTMENTS.map((d) => (
                      <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {user.role === "student" && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="year">Year</Label>
                  <div className="relative">
                    <BookOpen className="absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Select value={year} onValueChange={handleYearChange} required>
                      <SelectTrigger id="year" className="pl-10">
                        <SelectValue placeholder="Select Year" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4].map((y) => (
                          <SelectItem key={y} value={String(y)}>{y} Year</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {year && year !== "1" && (
                  <div className="space-y-2">
                    <Label htmlFor="semester">Semester</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Select value={semester} onValueChange={setSemester} required>
                        <SelectTrigger id="semester" className="pl-10">
                          <SelectValue placeholder="Select Sem" />
                        </SelectTrigger>
                        <SelectContent>
                          {getSemesterOptions(year).map((s) => (
                            <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={saving} className="rounded-xl shadow-glow min-w-[120px]">
                {saving ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Saving...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Save className="h-4 w-4" /> Save Changes
                  </span>
                )}
              </Button>
            </div>
          </form>
        </div>
      </Reveal>
    </div>
  );
};

export default Settings;
