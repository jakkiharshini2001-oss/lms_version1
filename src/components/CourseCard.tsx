import { Link } from "react-router-dom";
import { Star, Users } from "lucide-react";
import { Course, categoryStyles, formatStudents } from "@/data/courses";

export const CourseCard = ({ course }: { course: Course }) => {
  return (
    <Link
      to={`/courses/${course.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-base hover:-translate-y-1 hover:shadow-elevated"
    >
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          width={800}
          height={500}
          className="h-full w-full object-cover transition-base group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between">
          <span
            className={`rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${categoryStyles[course.categoryColor]}`}
          >
            {course.category}
          </span>
          <div className="flex items-center gap-1 text-sm font-medium">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            {course.rating}
          </div>
        </div>

        <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug text-foreground">
          {course.title}
        </h3>

        <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-4">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            <span className="font-medium text-foreground">{formatStudents(course.students)}</span> students
          </div>
          <div className="text-base font-bold text-primary">${course.price}.00</div>
        </div>
      </div>
    </Link>
  );
};
