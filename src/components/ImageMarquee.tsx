// Continuously scrolling course-image strip used on the landing page.
// Pure CSS marquee — duplicates the row so the loop is seamless.
import course1 from "@/assets/course-1.jpg";
import course2 from "@/assets/course-2.jpg";
import course3 from "@/assets/course-3.jpg";
import course4 from "@/assets/course-4.jpg";
import course5 from "@/assets/course-5.jpg";
import scroll1 from "@/assets/scroll-1.jpg";
import scroll2 from "@/assets/scroll-2.jpg";
import scroll3 from "@/assets/scroll-3.jpg";

const items = [
  { src: course1, label: "Product Design" },
  { src: scroll1, label: "Live Classroom" },
  { src: course2, label: "Web Development" },
  { src: scroll2, label: "Analytics" },
  { src: course3, label: "Data Science" },
  { src: scroll3, label: "Mobile Learning" },
  { src: course4, label: "Marketing" },
  { src: course5, label: "Business" },
];

export const ImageMarquee = () => {
  return (
    <section className="relative overflow-hidden border-y border-border bg-secondary/40 py-10">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-secondary/80 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-secondary/80 to-transparent"
        aria-hidden
      />
      <div className="flex w-max animate-marquee gap-5">
        {[...items, ...items].map((item, i) => (
          <figure
            key={`${item.label}-${i}`}
            className="relative h-44 w-72 shrink-0 overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-base hover:shadow-elevated sm:h-52 sm:w-80"
          >
            <img
              src={item.src}
              alt={item.label}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3 text-sm font-semibold text-white">
              {item.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
