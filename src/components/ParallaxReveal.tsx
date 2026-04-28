// Marketing-style scroll reveal: images animate in from alternating sides
// with a subtle parallax lift as the user scrolls down the page.
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight, Sparkles } from "lucide-react";
import scroll1 from "@/assets/scroll-1.jpg";
import scroll2 from "@/assets/scroll-2.jpg";
import scroll3 from "@/assets/scroll-3.jpg";
import course2 from "@/assets/course-2.jpg";

const items = [
  {
    eyebrow: "Trending now",
    title: "Cohort-based programs",
    desc: "Run scheduled cohorts with milestones, weekly live sessions, and peer accountability — built natively into your course.",
    image: scroll1,
    accent: "from-primary/80 via-primary/40 to-transparent",
    tag: "+38% completion",
  },
  {
    eyebrow: "Marketing tools",
    title: "Landing pages that convert",
    desc: "Spin up branded course pages with built-in SEO, testimonials, and one-click checkout. No designer required.",
    image: course2,
    accent: "from-accent/80 via-accent/40 to-transparent",
    tag: "12-min setup",
  },
  {
    eyebrow: "Mobile learning",
    title: "Beautiful on every screen",
    desc: "Pixel-perfect lessons on web, tablet, and mobile. Offline downloads keep learners moving — even at 30,000ft.",
    image: scroll3,
    accent: "from-primary/80 via-primary/40 to-transparent",
    tag: "iOS · Android · Web",
  },
  {
    eyebrow: "AI assistance",
    title: "Smarter feedback, faster",
    desc: "Auto-graded quizzes, AI-generated study guides, and instant lesson summaries — your teaching team multiplied.",
    image: scroll2,
    accent: "from-accent/80 via-accent/40 to-transparent",
    tag: "New · powered by AI",
  },
];

export const ParallaxReveal = () => {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-x-0 top-0 -z-10 h-[480px] bg-gradient-hero" />

      <div className="container">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
            <Sparkles className="h-3 w-3" />
            Why teams choose LMS
          </span>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            A platform that <span className="text-gradient-primary">scrolls beautifully</span> and
            scales seriously
          </h2>
          <p className="mt-3 text-muted-foreground">
            Each lesson, page, and dashboard is crafted to feel premium — so your brand looks the part from the very first scroll.
          </p>
        </Reveal>

        <div className="space-y-20 sm:space-y-28">
          {items.map((item, i) => {
            const reverse = i % 2 === 1;
            return (
              <div
                key={item.title}
                className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14 ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal direction={reverse ? "right" : "left"} className="lg:col-span-7">
                  <div className="group relative">
                    <div
                      className={`absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br ${item.accent} opacity-50 blur-3xl transition-opacity duration-500 group-hover:opacity-80`}
                    />
                    <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-elevated">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={1280}
                        height={800}
                        loading="lazy"
                        className="h-[320px] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] sm:h-[420px]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-foreground/30 via-transparent to-transparent" />

                      {/* Floating tag */}
                      <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-foreground shadow-card backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                        {item.tag}
                      </div>

                      {/* Bottom glass label */}
                      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-white/30 bg-white/15 px-4 py-3 backdrop-blur-md">
                        <span className="text-sm font-semibold text-white">{item.title}</span>
                        <ArrowUpRight className="h-4 w-4 text-white" />
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal direction={reverse ? "left" : "right"} delay={140} className="lg:col-span-5">
                  <div>
                    <span className="mb-3 inline-block rounded-md bg-primary-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
                      {item.eyebrow}
                    </span>
                    <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>

                    <div className="mt-6 flex items-center gap-4 border-t border-border pt-5">
                      <div className="flex -space-x-2">
                        {[0, 1, 2].map((n) => (
                          <div
                            key={n}
                            className="h-8 w-8 rounded-full border-2 border-background"
                            style={{
                              background: `linear-gradient(135deg, hsl(${210 + n * 12} 90% 60%), hsl(${
                                200 + n * 14
                              } 90% 70%))`,
                            }}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Loved by <span className="font-semibold text-foreground">2,400+ creators</span> using this feature this month
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
