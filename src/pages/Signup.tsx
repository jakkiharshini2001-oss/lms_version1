import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useAuth, DEPARTMENTS, Department } from "@/context/AuthContext";
import { toast } from "sonner";
import heroImg from "@/assets/hero.jpg";
import ouLogo from "@/assets/Eng_college_log 1 (2).png";

const Signup = () => {
  const { signUpStudent } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [department, setDepartment] = useState<Department | "">("");
  const [year, setYear] = useState<string>("");
  const [semester, setSemester] = useState<string>("");

  const handleYearChange = (newYear: string) => {
    setYear(newYear);
    setSemester("");
  };

  const getSemesterOptions = (y: string) => {
    switch (y) {
      case "2": return [{ label: "2-1", value: "3" }, { label: "2-2", value: "4" }];
      case "3": return [{ label: "3-1", value: "5" }, { label: "3-2", value: "6" }];
      case "4": return [{ label: "4-1", value: "7" }, { label: "4-2", value: "8" }];
      default: return [];
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoading(true);
    try {
      const password = String(fd.get("password"));
      const confirmPassword = String(fd.get("confirmPassword"));
      if (password !== confirmPassword) throw new Error("Passwords do not match");
      if (!department) throw new Error("Select a department");
      if (!year) throw new Error("Select a year");
      if (year !== "1" && !semester) throw new Error("Select a semester");
      await signUpStudent({
        email: String(fd.get("email")),
        password,
        studentName: String(fd.get("studentName")),
        hallTicketNo: String(fd.get("hallTicketNo")),
        department: department as Department,
        year: Number(year),
        semester: year === "1" ? 1 : Number(semester),
        course: String(fd.get("course") || ""),
      });
      toast.success("Account created! Check your email to confirm if required.");
      navigate("/login");
    } catch (err: any) {
      toast.error(err.message ?? "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2 lg:h-screen lg:overflow-hidden">
      <div className="flex flex-col px-6 py-10 sm:px-12 lg:px-16 overflow-y-auto">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl">
            <img src={ouLogo} alt="LMS logo" className="h-10 w-10 rounded-sm object-cover" />
          </div>
          <span className="font-display text-lg font-bold">LMS · Osmania University</span>
        </Link>

        <div className="mx-auto my-auto w-full max-w-md">
          <h1 className="font-display text-2xl font-extrabold">Welcome to LMS Student Register</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Restricted to Osmania University users.
          </p>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <Field icon={<User className="h-4 w-4" />} label="Name" name="studentName" required />
            <Field icon={<Mail className="h-4 w-4" />} label="Please enter your Educational Email id" name="email" type="email" required />
            <Field label="Hall Ticket No." name="hallTicketNo" required />
            <Field label="Course" name="course" placeholder="e.g. B.Tech" />
            <div className="space-y-1.5">
              <Label>Department</Label>
              <Select value={department} onValueChange={(v) => setDepartment(v as Department)}>
                <SelectTrigger className="h-11"><SelectValue placeholder="Select department" /></SelectTrigger>
                <SelectContent>
                  {DEPARTMENTS.map((d) => (
                    <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className={`grid ${year === "1" || !year ? "grid-cols-1" : "grid-cols-2"} gap-3`}>
              <div className="space-y-1.5">
                <Label>Year</Label>
                <Select value={year} onValueChange={handleYearChange}>
                  <SelectTrigger className="h-11"><SelectValue placeholder="Year" /></SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4].map((y) => (
                      <SelectItem key={y} value={String(y)}>{y}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {year && year !== "1" && (
                <div className="space-y-1.5">
                  <Label>Semester</Label>
                  <Select value={semester} onValueChange={setSemester}>
                    <SelectTrigger className="h-11"><SelectValue placeholder="Semester" /></SelectTrigger>
                    <SelectContent>
                      {getSemesterOptions(year).map((s) => (
                        <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <Field icon={<Lock className="h-4 w-4" />} label="Password" name="password" type="password" required minLength={6} />
            <Field icon={<Lock className="h-4 w-4" />} label="Confirm Password" name="confirmPassword" type="password" required minLength={6} />

            <Button variant="hero" size="lg" className="w-full" type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground">© 2026 LMS · Osmania University</p>
      </div>

      <div className="relative hidden overflow-hidden bg-gradient-primary lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(0_0%_100%/0.2),transparent_60%)]" />
        <div className="relative flex h-full flex-col justify-between p-12 text-primary-foreground">
          <div className="max-w-md">
            <h2 className="font-display text-4xl font-extrabold leading-tight">
              Built exclusively for<br />Osmania University.
            </h2>
            <p className="mt-4 text-primary-foreground/85">
              Branch-filtered courses, lecture videos, notes, and instantly-graded MCQs.
            </p>
          </div>
          <img src={heroImg} alt="Learning" width={1024} height={832}
            className="mt-8 min-h-0 flex-1 rounded-2xl object-contain object-bottom shadow-elevated animate-float" />
        </div>
      </div>
    </div>
  );
};

const Field = ({
  label, name, type = "text", required, placeholder, minLength, icon,
}: {
  label: string; name: string; type?: string; required?: boolean;
  placeholder?: string; minLength?: number; icon?: React.ReactNode;
}) => (
  <div className="space-y-1.5">
    <Label htmlFor={name}>{label}</Label>
    <div className="relative">
      {icon && (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          {icon}
        </span>
      )}
      <Input
        id={name} name={name} type={type} required={required}
        minLength={minLength} placeholder={placeholder}
        className={`h-11 ${icon ? "pl-10" : ""}`}
      />
    </div>
  </div>
);

export default Signup;
