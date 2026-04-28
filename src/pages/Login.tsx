import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import heroImg from "@/assets/hero.jpg";
import ouLogo from "@/assets/Eng_college_log 1 (2).png";

const Login = () => {
  const { signInWithEmail } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "");
    const password = String(fd.get("password") || "");
    if (!email || !password) return;
    setLoading(true);
    try {
      await signInWithEmail(email, password);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.message ?? "Sign in failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-10 sm:px-12 lg:px-16">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl">
            {/* <GraduationCap className="h-5 w-5 text-primary-foreground" /> */}
            <img src={ouLogo} alt="LMS logo" className="h-10 w-10 rounded-sm object-cover" />
          </div>
          <span className="font-display text-lg font-bold">LMS · Osmania University</span>
        </Link>

        <div className="mx-auto my-auto w-full max-w-sm">
          <h1 className="font-display text-3xl font-extrabold">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in with your university email.
          </p>

          <form className="mt-8 space-y-4" onSubmit={onSubmit}>
            <div className="space-y-1.5">
              <Label htmlFor="email">University Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" name="email" type="email" placeholder="you@osmania.ac.in" className="h-11 pl-10" required />
              </div>
              <p className="text-xs text-muted-foreground">
                Students: @osmania.ac.in · Faculty/Admin: @uceou.edu
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" name="password" type="password" placeholder="••••••••" className="h-11 pl-10" required />
              </div>
            </div>

            <Button variant="hero" size="lg" className="w-full" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link to="/signup" className="font-semibold text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground">© 2026 LMS · Osmania University</p>
      </div>

      <div className="relative hidden overflow-hidden bg-gradient-primary lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(0_0%_100%/0.2),transparent_60%)]" />
        <div className="relative flex h-full flex-col justify-between p-12 text-primary-foreground">
          <div className="max-w-md">
            <h2 className="font-display text-4xl font-extrabold leading-tight">
              The official LMS<br />for Osmania University.
            </h2>
            <p className="mt-4 text-primary-foreground/85">
              Lectures, notes, and instant-graded MCQs — all branch-aware.
            </p>
          </div>
          <img src={heroImg} alt="Online learning" width={1024} height={832}
            className="rounded-2xl shadow-elevated animate-float" />
        </div>
      </div>
    </div>
  );
};

export default Login;
