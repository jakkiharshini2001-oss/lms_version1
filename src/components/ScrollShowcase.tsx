import { Reveal } from "@/components/Reveal";
import { CheckCircle2 } from "lucide-react";
import scroll1 from "@/assets/scroll-1.jpg";
import scroll2 from "@/assets/scroll-2.jpg";
import scroll3 from "@/assets/scroll-3.jpg";

const blocks = [
  {
    eyebrow: "Live classroom",
    title: "Teach interactively, reach globally",
    desc: "Stream lectures, host Q&A, and engage your learners in real time. Recorded sessions are auto-saved to your course library.",
    image: scroll1,
    bullets: ["HD video streaming", "Live polls & chat", "Auto-recorded replays"],
    reverse: false,
  },
  {
    eyebrow: "Insightful analytics",
    title: "Know what works — instantly",
    desc: "Track engagement, completion rates, and revenue per course in one beautiful dashboard. Identify drop-offs and improve fast.",
    image: scroll2,
    bullets: ["Per-lesson watch time", "Quiz performance", "Revenue & payouts"],
    reverse: true,
  },
  {
    eyebrow: "Premium learning",
    title: "Beautiful lessons on every device",
    desc: "Students watch protected videos, take quizzes, and download materials — across web, tablet, and mobile, online or offline.",
    image: scroll3,
    bullets: ["DRM-protected videos", "Offline downloads", "Cross-device sync"],
    reverse: false,
  },
];

export const ScrollShowcase = () => {
  return (
    <section className="bg-secondary/40 py-20">
      <div className="container space-y-24">
        {blocks.map((b, i) => (
          <div
            key={b.title}
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${b.reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            <Reveal direction={b.reverse ? "right" : "left"}>
              <div className="relative">
                <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-primary opacity-15 blur-3xl" />
                <img
                  src={b.image}
                  alt={b.title}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="w-full rounded-3xl border border-border shadow-elevated"
                />
              </div>
            </Reveal>

            <Reveal direction={b.reverse ? "left" : "right"} delay={120}>
              <div>
                <span className="mb-3 inline-block rounded-md bg-primary-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
                  {b.eyebrow}
                </span>
                <h3 className="font-display text-3xl font-bold sm:text-4xl">{b.title}</h3>
                <p className="mt-4 text-muted-foreground">{b.desc}</p>
                <ul className="mt-6 space-y-3">
                  {b.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
};
