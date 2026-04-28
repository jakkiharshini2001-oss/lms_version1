import { NavLink, Link, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import {

  LayoutDashboard,
  BookOpen,
  Heart,
  Star,
  HelpCircle,
  ShoppingBag,
  Bell,
  Settings,
  LogOut,
  Search,
  Upload,
  ChevronDown,
  Users,
  ShieldCheck,
  CreditCard,
  Tags,
  GitBranch,
  Award,
  UsersRound,
  BarChart3,
  Package,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/context/AuthContext";
import ouLogo from "@/assets/Eng_college_log 1 (2).png";

export const DashboardLayout = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const isEducator = user?.role === "faculty";
  const isAdmin = user?.role === "admin";
  const [semesterFilter, setSemesterFilter] = useState(() => {
    if (user?.role === "student" && user.year) {
      if (user.year === 1) return "1st Year";
      if (user.semester) {
        const semPart = user.semester % 2 === 1 ? 1 : 2;
        return `${user.year}-${semPart}`;
      }
    }
    return "All";
  });

  const mainNav = isAdmin
    ? [
      { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
      { to: "/dashboard/admin/analytics", label: "Analytics", icon: BarChart3 },
      { to: "/dashboard/admin/subscriptions", label: "Subscriptions", icon: Package },
      { to: "/dashboard/admin/users", label: "Users", icon: Users },
      { to: "/dashboard/admin/approvals", label: "Approvals", icon: ShieldCheck },
      { to: "/dashboard/admin/payments", label: "Payments", icon: CreditCard },
      { to: "/dashboard/admin/categories", label: "Categories", icon: Tags },
      { to: "/dashboard/admin/settings", label: "Platform settings", icon: Settings },
    ]
    : [
      { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
      { to: "/dashboard/courses", label: isEducator ? "My Courses" : "Enrolled", icon: BookOpen },
      ...(isEducator
        ? [
          { to: "/dashboard/upload", label: "Upload lecture", icon: Upload },
          { to: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
          { to: "/dashboard/content", label: "Content suite", icon: Layers },
          { to: "/dashboard/paths", label: "Learning Paths", icon: GitBranch },
          { to: "/dashboard/learners", label: "Learners", icon: UsersRound },
          { to: "/dashboard/completion", label: "Completion", icon: Award },
        ]
        : [
          { to: "/dashboard/wishlist", label: "Wishlist", icon: Heart },
          { to: "/dashboard/rewards", label: "Rewards", icon: Award },
        ]),
      { to: "/dashboard/reviews", label: "Reviews", icon: Star },
      { to: "/dashboard/quiz", label: isEducator ? "Quizzes" : "My Quiz", icon: HelpCircle },
      { to: "/dashboard/orders", label: isEducator ? "Earnings" : "Order History", icon: ShoppingBag },
    ];

  const secondaryNav = [
    { to: "/dashboard/notifications", label: "Notifications", icon: Bell },
    { to: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  const handleLogout = () => {
    signOut();
    navigate("/");
  };

  const initials =
    (user?.name || "U")
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

  const portalLabel = isAdmin ? "Admin console" : isEducator ? "Educator workspace" : "Student portal";
  const portalClasses = isAdmin
    ? "border-destructive/20 bg-destructive/10 text-destructive"
    : isEducator
      ? "border-primary/20 bg-primary-soft text-primary"
      : "border-success/20 bg-success-soft text-success";
  const portalDot = isAdmin ? "bg-destructive" : isEducator ? "bg-primary" : "bg-success";

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="flex">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
          <Link to="/" className="flex h-16 items-center gap-2.5 border-b border-sidebar-border bg-white px-6 text-primary">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl ">
              <img src={ouLogo} alt="LMS logo" className="h-10 w-10 rounded-sm object-cover" />
            </div>
            <span className="font-display text-lg font-bold">LMS</span>
          </Link>

          <div className="px-4 pt-4">
            <div
              className={cn(
                "flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold",
                portalClasses,
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", portalDot)} />
              {portalLabel}
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-4">
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {isAdmin ? "Administer" : isEducator ? "Manage" : "Learning"}
            </p>
            <ul className="space-y-1">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-base",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/50",
                      )
                    }
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <p className="mb-3 mt-8 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Account
            </p>
            <ul className="space-y-1">
              {secondaryNav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-base",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/50",
                      )
                    }
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground transition-base hover:bg-sidebar-accent/50"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-xl sm:px-6">
            <div className="relative hidden max-w-md flex-1 sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={isAdmin ? "Search users, courses, transactions..." : "Search courses, lessons, students..."}
                className="h-10 border-border bg-secondary/60 pl-9"
              />
            </div>

            {!isAdmin && !isEducator && (
              <div className="ml-2 hidden sm:block">
                <Select value={semesterFilter} onValueChange={setSemesterFilter}>
                  <SelectTrigger className="w-[140px] h-10 border-border bg-secondary/60">
                    <SelectValue placeholder="Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Semesters</SelectItem>
                    <SelectItem value="1st Year">1st Year</SelectItem>
                    <SelectItem value="2-1">2-1</SelectItem>
                    <SelectItem value="2-2">2-2</SelectItem>
                    <SelectItem value="3-1">3-1</SelectItem>
                    <SelectItem value="3-2">3-2</SelectItem>
                    <SelectItem value="4-1">4-1</SelectItem>
                    <SelectItem value="4-2">4-2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="flex-1" />
            {isEducator && (
              <Button variant="hero" size="sm" asChild className="hidden sm:inline-flex">
                <Link to="/dashboard/upload">
                  <Upload className="h-4 w-4" />
                  Upload Course
                </Link>
              </Button>
            )}
            {isAdmin && (
              <Button variant="hero" size="sm" asChild className="hidden sm:inline-flex">
                <Link to="/dashboard/admin/approvals">
                  <ShieldCheck className="h-4 w-4" />
                  Review approvals
                </Link>
              </Button>
            )}

            <button className="relative rounded-lg p-2 text-muted-foreground transition-base hover:bg-secondary">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-2.5 py-1.5 outline-none transition-colors hover:bg-accent focus:bg-accent">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-xs font-bold text-primary-foreground">
                  {initials}
                </div>
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold leading-tight">{user?.name ?? "Guest"}</p>
                  <p className="text-[11px] capitalize text-muted-foreground">{user?.role ?? "—"}</p>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/dashboard/settings")} className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/dashboard/help")} className="cursor-pointer">
                  <HelpCircle className="mr-2 h-4 w-4" />
                  <span>Help</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <Outlet context={{ semesterFilter }} />
          </main>
        </div>
      </div>
    </div>
  );
};
