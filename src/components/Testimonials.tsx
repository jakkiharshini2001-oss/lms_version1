import { Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import avatar1 from "@/assets/avatar-1.jpg";
import avatar2 from "@/assets/avatar-2.jpg";
import avatar3 from "@/assets/avatar-3.jpg";

const items = [
  {
    quote:
      "LMS transformed how I publish courses. I went from idea to first sale in under a week — the upload flow is unreal.",
    name: "Amelia Carter",
    role: "Senior UX Educator",
    avatar: avatar1,
  },
  {
    quote:
      "The analytics dashboard tells me exactly which lectures students rewatch. I can fix weak spots overnight.",
    name: "David Henriksen",
    role: "Cloud Architect & Author",
    avatar: avatar2,
  },
  {
    quote:
      "I earned my first three certificates here. The lessons are bite-sized, the quizzes are fun, and the instructors actually care.",
    name: "Kenji Tanaka",
    role: "Junior Developer",
    avatar: avatar3,
  },
];

export const Testimonials = () => {
  return (
    <section className="container py-20">
      <Reveal className="mx-auto mb-12 max-w-2xl text-center">
        <span className="mb-3 inline-block rounded-md bg-accent-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent">
          Loved by 120k+ learners
        </span>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          What educators &amp; students say
        </h2>
        <p className="mt-3 text-muted-foreground">
          Real reviews from people building careers and businesses on LMS.
        </p>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-3">
        {items.map((t, i) => (
          <Reveal key={t.name} delay={i * 120}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-card transition-base hover:-translate-y-1 hover:shadow-elevated">
              <Quote className="h-7 w-7 text-primary/30" />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <img
                  src={t.avatar}
                  alt={t.name}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
