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

const FacultySignup = () => {
  const { signUpFaculty } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [department, setDepartment] = useState<Department | "">("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoading(true);
    try {
      const password = String(fd.get("password"));
      const confirmPassword = String(fd.get("confirmPassword"));
      if (password !== confirmPassword) throw new Error("Passwords do not match");
      if (!department) throw new Error("Select a department");
      await signUpFaculty({
        email: String(fd.get("email")),
        password,
        facultyName: String(fd.get("facultyName")),
        employeeId: String(fd.get("employeeId")),
        department: department as Department,
      });
      toast.success("Account created! Check your email to confirm if required.");
      navigate("/login/faculty");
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
          <div className="flex h-9 w-9 items-center justify-center rounded-xl ">
            <img src={ouLogo} alt="LMS logo" className="h-10 w-10 rounded-sm object-cover" />
          </div>
          <span className="font-display text-lg font-bold">LMS · Osmania University</span>
        </Link>

        <div className="mx-auto my-auto w-full max-w-md">
          <h1 className="font-display text-3xl font-extrabold">Welcome to LMS Faculty Register</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Restricted to Osmania University faculty.
          </p>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div className="space-y-1.5">
              <Label htmlFor="facultyName">Name</Label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="facultyName" name="facultyName" placeholder="Dr. John Doe" className="h-11 pl-10" required />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Please Enter Your Educational Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" name="email" type="email" placeholder="you@uceou.edu" className="h-11 pl-10" required />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="employeeId">Employee ID</Label>
              <Input id="employeeId" name="employeeId" placeholder="e.g. EMP12345" className="h-11" required />
            </div>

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

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" name="password" type="password" placeholder="••••••••" className="h-11 pl-10" required minLength={6} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="confirmPassword" name="confirmPassword" type="password" placeholder="••••••••" className="h-11 pl-10" required minLength={6} />
              </div>
            </div>

            <Button variant="hero" size="lg" className="w-full" type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login/faculty" className="font-semibold text-primary hover:underline">Sign in</Link>
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground">© 2026 LMS · Osmania University</p>
      </div>

      <div className="relative hidden overflow-hidden bg-gradient-primary lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(0_0%_100%/0.2),transparent_60%)]" />
        <div className="relative flex h-full flex-col justify-between p-12 text-primary-foreground">
          <div className="max-w-md">
            <h2 className="font-display text-4xl font-extrabold leading-tight">
              Manage your courses<br />with ease.
            </h2>
            <p className="mt-4 text-primary-foreground/85">
              Upload lectures, create quizzes, track learner progress, and share resources all in one place.
            </p>
          </div>
          <img src={heroImg} alt="Teaching dashboard" width={1024} height={832}
            className="mt-8 min-h-0 flex-1 rounded-2xl object-contain object-bottom shadow-elevated animate-float" />
        </div>
      </div>
    </div>
  );
};

export default FacultySignup;
