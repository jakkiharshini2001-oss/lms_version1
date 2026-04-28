import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type UploadedLesson = {
  id: string;
  title: string;
  videoName: string;
  duration: string;
};

export type UploadedCourse = {
  id: string;
  title: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  thumbnail?: string;
  lessons: UploadedLesson[];
  createdBy: string;
  createdAt: string;
  status: "draft" | "published";
};

type Ctx = {
  myCourses: UploadedCourse[];
  addCourse: (c: Omit<UploadedCourse, "id" | "createdAt">) => UploadedCourse;
  removeCourse: (id: string) => void;
};

const KEY = "LMS.courses.uploaded";

const CoursesContext = createContext<Ctx | undefined>(undefined);

export const CoursesProvider = ({ children }: { children: ReactNode }) => {
  const [myCourses, setMyCourses] = useState<UploadedCourse[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setMyCourses(JSON.parse(raw));
    } catch {}
  }, []);

  const persist = (next: UploadedCourse[]) => {
    setMyCourses(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const addCourse: Ctx["addCourse"] = (c) => {
    const created: UploadedCourse = {
      ...c,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    persist([created, ...myCourses]);
    return created;
  };

  const removeCourse = (id: string) => persist(myCourses.filter((c) => c.id !== id));

  return (
    <CoursesContext.Provider value={{ myCourses, addCourse, removeCourse }}>
      {children}
    </CoursesContext.Provider>
  );
};

export const useUploadedCourses = () => {
  const ctx = useContext(CoursesContext);
  if (!ctx) throw new Error("useUploadedCourses must be used inside CoursesProvider");
  return ctx;
};
