import course1 from "@/assets/course-1.jpg";
import course2 from "@/assets/course-2.jpg";
import course3 from "@/assets/course-3.jpg";
import course4 from "@/assets/course-4.jpg";
import course5 from "@/assets/course-5.jpg";

export type Course = {
  id: string;
  title: string;
  category: string;
  categoryColor: "indigo" | "amber" | "emerald" | "rose";
  image: string;
  rating: number;
  students: number;
  price: number;
  instructor: string;
  duration: string;
  lessons: number;
  level: "Beginner" | "Intermediate" | "Advanced";
};

export const courses: Course[] = [
  {
    id: "1",
    title: "Complete Blender Creator: Learn 3D Modelling for Beginners",
    category: "Development",
    categoryColor: "indigo",
    image: course1,
    rating: 4.8,
    students: 435671,
    price: 16,
    instructor: "Salman H.",
    duration: "12h 30m",
    lessons: 48,
    level: "Beginner",
  },
  {
    id: "2",
    title: "SQL Bootcamp 2025 for Newbies: Weekender Crash Course",
    category: "Development",
    categoryColor: "indigo",
    image: course2,
    rating: 4.5,
    students: 128430,
    price: 13,
    instructor: "Andrea Yates",
    duration: "8h 10m",
    lessons: 32,
    level: "Beginner",
  },
  {
    id: "3",
    title: "SEO 2026: Complete SEO Training + SEO for WordPress Websites",
    category: "Marketing",
    categoryColor: "amber",
    image: course3,
    rating: 4.5,
    students: 92118,
    price: 13,
    instructor: "Joeddy Moody",
    duration: "10h 45m",
    lessons: 56,
    level: "Intermediate",
  },
  {
    id: "4",
    title: "Graphic Design Masterclass — Learn Great Design Principles",
    category: "Design",
    categoryColor: "rose",
    image: course5,
    rating: 4.7,
    students: 215903,
    price: 19,
    instructor: "Leighton Trebill",
    duration: "14h 20m",
    lessons: 62,
    level: "Intermediate",
  },
  {
    id: "5",
    title: "[NEW] Ultimate AWS Certified Cloud Practitioner — 2026",
    category: "Development",
    categoryColor: "indigo",
    image: course4,
    rating: 4.6,
    students: 318220,
    price: 22,
    instructor: "Robertjohn Martin",
    duration: "16h 00m",
    lessons: 74,
    level: "Advanced",
  },
  {
    id: "6",
    title: "2026 Complete Python Bootcamp: From Zero to Hero in Python",
    category: "Development",
    categoryColor: "indigo",
    image: course3,
    rating: 4.9,
    students: 528901,
    price: 18,
    instructor: "Pele Cataldi",
    duration: "22h 15m",
    lessons: 96,
    level: "Beginner",
  },
  {
    id: "7",
    title: "UX Research Fundamentals: From Discovery to Insights",
    category: "Design",
    categoryColor: "rose",
    image: course2,
    rating: 4.6,
    students: 41280,
    price: 15,
    instructor: "Alieu Yocum",
    duration: "6h 50m",
    lessons: 28,
    level: "Beginner",
  },
  {
    id: "8",
    title: "Product Management for Engineers: Building Real Products",
    category: "Business",
    categoryColor: "emerald",
    image: course1,
    rating: 4.4,
    students: 67430,
    price: 24,
    instructor: "Duriel Ripka",
    duration: "9h 30m",
    lessons: 38,
    level: "Intermediate",
  },
  {
    id: "surface-hardening",
    title: "Surface Hardening Process",
    category: "Development",
    categoryColor: "indigo",
    image: course4,
    rating: 4.7,
    students: 12875,
    price: 0,
    instructor: "Prof. K. Ramesh",
    duration: "3h 45m",
    lessons: 8,
    level: "Intermediate",
  },
];

export const categoryStyles: Record<Course["categoryColor"], string> = {
  indigo: "bg-primary-soft text-primary",
  amber: "bg-warning-soft text-warning",
  emerald: "bg-success-soft text-success",
  rose: "bg-[hsl(340_85%_96%)] text-[hsl(340_75%_55%)]",
};

export const formatStudents = (n: number) => {
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`;
  return String(n);
};
