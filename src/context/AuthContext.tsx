import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session, User } from "@supabase/supabase-js";

export type UserRole = "student" | "faculty" | "admin";
export type Department =
  | "BME" | "CIVIL" | "CSE" | "ECE" | "EEE" | "MECH" | "MINING"
  | "CHEM" | "PHY" | "ENG" | "MATH" | "PED";

export const DEPARTMENTS: { value: Department; label: string }[] = [
  { value: "BME", label: "Biomedical Engineering" },
  { value: "CIVIL", label: "Civil Engineering" },
  { value: "CSE", label: "Computer Science & Engg." },
  { value: "ECE", label: "Electronics & Communication Engg." },
  { value: "EEE", label: "Electrical Engineering" },
  { value: "MECH", label: "Mechanical Engineering" },
  { value: "MINING", label: "Mining Engineering" },
  { value: "CHEM", label: "Chemistry" },
  { value: "PHY", label: "Physics" },
  { value: "ENG", label: "English" },
  { value: "MATH", label: "Mathematics" },
  { value: "PED", label: "Physical Education" },
];

export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: Department;
  year?: number;
  semester?: number;
};

export type StudentSignup = {
  email: string;
  password: string;
  studentName: string;
  hallTicketNo: string;
  department: Department;
  year: number;
  semester: number;
  course?: string;
};

export type FacultySignup = {
  email: string;
  password: string;
  facultyName: string;
  employeeId: string;
  department: Department;
};

type AuthContextValue = {
  user: AuthUser | null;
  session: Session | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpStudent: (data: StudentSignup) => Promise<void>;
  signUpFaculty: (data: FacultySignup) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STUDENT_DOMAIN = "@osmania.ac.in";
const STAFF_DOMAIN = "@uceou.edu";
const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

const loadProfile = async (sbUser: User): Promise<AuthUser | null> => {
  let roleRow: { role: string } | null = null;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const { data, error } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", sbUser.id)
      .maybeSingle();

    if (error) console.error("[auth] role lookup failed", error);
    if (data?.role) {
      roleRow = data;
      break;
    }
    await wait(250);
  }

  // No role row = signup did not finish (e.g. faculty insert failed).
  // Do NOT silently fall back to "student" — that misroutes faculty/admins.
  if (!roleRow?.role) {
    console.warn(
      `[auth] No role found for user ${sbUser.id} (${sbUser.email}). ` +
        "The signup likely failed before the user_roles row was inserted. " +
        "Backfill via SQL or re-run signup.",
    );
    return null;
  }

  const role = roleRow.role as UserRole;

  if (role === "student") {
    const { data } = await supabase
      .from("students")
      .select("student_name, department, year, semester")
      .eq("id", sbUser.id)
      .maybeSingle();
    return {
      id: sbUser.id,
      email: sbUser.email ?? "",
      role: "student",
      name: data?.student_name ?? sbUser.email?.split("@")[0] ?? "Student",
      department: data?.department as Department | undefined,
      year: data?.year ?? undefined,
      semester: data?.semester ?? undefined,
    };
  }
  if (role === "faculty") {
    const { data } = await supabase
      .from("faculty")
      .select("faculty_name, department")
      .eq("id", sbUser.id)
      .maybeSingle();
    return {
      id: sbUser.id,
      email: sbUser.email ?? "",
      role: "faculty",
      name: data?.faculty_name ?? "Faculty",
      department: data?.department as Department | undefined,
    };
  }
  const { data } = await supabase
    .from("admins")
    .select("admin_name")
    .eq("id", sbUser.id)
    .maybeSingle();
  return {
    id: sbUser.id,
    email: sbUser.email ?? "",
    role: "admin",
    name: data?.admin_name ?? "Admin",
  };
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, sess) => {
      setLoading(true);
      setSession(sess);
      if (sess?.user) {
        // Defer profile fetch to avoid deadlocks
        setTimeout(() => {
          loadProfile(sess.user).then(setUser).finally(() => setLoading(false));
        }, 0);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      if (session?.user) setUser(await loadProfile(session.user));
      setLoading(false);
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  const signInWithEmail = async (email: string, password: string) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setLoading(false);
      throw error;
    }
    const authUser = data.user ?? data.session?.user;
    if (authUser) setUser(await loadProfile(authUser));
    setLoading(false);
  };

  const signUpStudent = async (d: StudentSignup) => {
    if (!d.email.toLowerCase().endsWith(STUDENT_DOMAIN)) {
      throw new Error(`Students must use a ${STUDENT_DOMAIN} email`);
    }
    const redirectUrl = `${window.location.origin}/dashboard`;
    const { data, error } = await supabase.auth.signUp({
      email: d.email,
      password: d.password,
      options: { emailRedirectTo: redirectUrl },
    });
    if (error) throw error;
    const authUser = data.user ?? data.session?.user;
    const uid = authUser?.id;
    if (!uid) throw new Error("Signup failed");

    const { error: pErr } = await supabase.from("students").insert({
      id: uid,
      email: d.email,
      student_name: d.studentName,
      hall_ticket_no: d.hallTicketNo,
      department: d.department,
      year: d.year,
      semester: d.semester,
      course: d.course ?? null,
    });
    if (pErr) throw pErr;

    const { error: rErr } = await supabase
      .from("user_roles")
      .insert({ user_id: uid, role: "student" });
    if (rErr) throw rErr;
    if (authUser) setUser(await loadProfile(authUser));
  };

  const signUpFaculty = async (d: FacultySignup) => {
    if (!d.email.toLowerCase().endsWith(STAFF_DOMAIN)) {
      throw new Error(`Faculty must use a ${STAFF_DOMAIN} email`);
    }
    const redirectUrl = `${window.location.origin}/dashboard`;
    const { data, error } = await supabase.auth.signUp({
      email: d.email,
      password: d.password,
      options: { emailRedirectTo: redirectUrl },
    });
    if (error) throw error;
    const authUser = data.user ?? data.session?.user;
    const uid = authUser?.id;
    if (!uid) throw new Error("Signup failed");

    const { error: pErr } = await supabase.from("faculty").insert({
      id: uid,
      email: d.email,
      faculty_name: d.facultyName,
      employee_id: d.employeeId,
      department: d.department,
    });
    if (pErr) throw pErr;

    const { error: rErr } = await supabase
      .from("user_roles")
      .insert({ user_id: uid, role: "faculty" });
    if (rErr) throw rErr;
    if (authUser) setUser(await loadProfile(authUser));
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
  };

  const refreshProfile = async () => {
    if (session?.user) {
      const profile = await loadProfile(session.user);
      setUser(profile);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, session, loading, signInWithEmail, signUpStudent, signUpFaculty, signOut, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
