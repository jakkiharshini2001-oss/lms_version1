import { NavLink, Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, BookOpen, Home, LogIn, LogOut, Phone, Mail, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import ouLogo from "@/assets/ou-logo.png";

const nav = [
  { to: "/", label: "Home", icon: Home },
  { to: "/courses", label: "Departments", icon: BookOpen },
  { to: "/login/faculty", label: "Faculty Log In", icon: LogIn },
];

export const SiteHeader = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const initials =
    (user?.name || "")
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top gov ribbon */}
      <div className="bg-primary text-primary-foreground">
        <div className="container flex h-9 items-center justify-between text-[11px] font-medium uppercase tracking-wider">
          <span className="hidden sm:inline">Government of Telangana · Osmania University</span>
          <span className="sm:hidden">Govt. of Telangana · OU</span>
          <span className="hidden md:inline">An Autonomous Institution · Estd. 1917</span>
        </div>
      </div>

      <div className="border-b-2 border-primary bg-card/95 backdrop-blur-md">
        <div className="container flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={ouLogo} alt="University College of Engineering, Osmania University crest" className="h-14 w-14 object-contain" />
            <div className="leading-tight">
              <p className="font-display text-base font-bold text-primary sm:text-lg">University College of Engineering</p>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Osmania University · Hyderabad</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "rounded-sm px-4 py-2 font-ui text-sm font-semibold uppercase tracking-wide transition-base",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-primary-soft hover:text-primary",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="hidden items-center gap-2 rounded-sm border border-border bg-card px-2 py-1.5 text-sm sm:flex"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                    {initials || "U"}
                  </span>
                  <span className="hidden font-semibold md:inline">{user.name.split(" ")[0]}</span>
                  <span className="hidden rounded-sm bg-accent/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary md:inline">
                    {user.role}
                  </span>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    signOut();
                    navigate("/");
                  }}
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Sign out</span>
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
                  <Link to="/login">
                    <LogIn className="h-4 w-4" />
                    <span>Sign In</span>
                  </Link>
                </Button>
                <Button size="sm" asChild className="bg-primary text-primary-foreground hover:bg-primary-glow">
                  <Link to="/signup">Register</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export const SiteFooter = () => {
  return (
    <footer className="mt-24 border-t-4 border-accent bg-sidebar text-sidebar-foreground">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src={ouLogo} alt="OU College of Engineering crest" className="h-14 w-14 object-contain bg-sidebar-foreground/95 rounded-full p-1" />
              <div>
                <p className="font-display text-lg font-bold text-sidebar-foreground">University College of Engineering</p>
                <p className="text-xs uppercase tracking-wider text-sidebar-foreground/70">Osmania University, Hyderabad</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-sidebar-foreground/80">
              An autonomous institution established in 1917, dedicated to academic excellence in engineering and the sciences. The official learning portal for faculty and students.
            </p>
            <p className="mt-4 font-display text-sm italic text-sidebar-primary">"Luceat Lux Vestra" — Let your light shine</p>
          </div>

          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-sidebar-primary">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-sidebar-foreground/85">
              <li><Link to="/courses" className="hover:text-sidebar-primary">Departments</Link></li>
              <li><Link to="/dashboard" className="hover:text-sidebar-primary">Student Portal</Link></li>
              <li><Link to="/login/faculty" className="hover:text-sidebar-primary">Faculty Login</Link></li>
              <li><Link to="/signup" className="hover:text-sidebar-primary">Student Registration</Link></li>
              <li><Link to="/signup/faculty" className="hover:text-sidebar-primary">Faculty Registration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-sidebar-primary">Contact</h4>
            <ul className="space-y-3 text-sm text-sidebar-foreground/85">
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sidebar-primary" /><span>UCE, Osmania University Campus, Hyderabad – 500007, Telangana</span></li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-sidebar-primary" /><span>+91 40 2768 2444</span></li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-sidebar-primary" /><span>principal.uce@osmania.ac.in</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-sidebar-border pt-6 text-xs text-sidebar-foreground/70 sm:flex-row">
          <p>© {new Date().getFullYear()} University College of Engineering, Osmania University. All rights reserved.</p>
          <p className="uppercase tracking-wider">An Official Academic Portal</p>
        </div>
      </div>
    </footer>
  );
};
