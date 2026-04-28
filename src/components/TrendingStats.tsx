import { GraduationCap, BookOpen, TrendingUp, Globe2 } from "lucide-react";
import { useCountUp } from "@/hooks/use-count-up";
import { Reveal } from "@/components/Reveal";

type Stat = {
  icon: typeof GraduationCap;
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  hint: string;
};

const stats: Stat[] = [
  { icon: GraduationCap, value: 124000, suffix: "+", label: "Active learners", hint: "growing weekly" },
  { icon: BookOpen, value: 9400, suffix: "+", label: "Premium courses", hint: "across 40 categories" },
  { icon: TrendingUp, value: 92, decimals: 0, suffix: "%", label: "Completion rate", hint: "industry-leading" },
  { icon: Globe2, value: 138, label: "Countries reached", hint: "and counting" },
];

const Counter = ({ stat }: { stat: Stat }) => {
  const { ref, display } = useCountUp(stat.value, { decimals: stat.decimals ?? 0 });
  return (
    <span ref={ref} className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
      {display}
      {stat.suffix}
    </span>
  );
};

export const TrendingStats = () => {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-primary p-1 shadow-elevated">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,hsl(0_0%_100%/0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,hsl(199_89%_70%/0.25),transparent_55%)]" />

            <div className="relative grid grid-cols-2 gap-px overflow-hidden rounded-[1.4rem] bg-white/10 lg:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 90} direction="scale">
                  <div className="group relative h-full bg-gradient-to-br from-white/95 to-white/85 p-6 backdrop-blur-md transition-base hover:from-white hover:to-white sm:p-8">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary transition-base group-hover:scale-110">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-baseline gap-1 text-foreground">
                      <Counter stat={s} />
                    </div>
                    <p className="mt-1 text-sm font-semibold text-foreground">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.hint}</p>
                    <span className="absolute inset-x-6 bottom-3 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-primary transition-transform duration-500 group-hover:scale-x-100" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <p className="mt-5 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Trusted momentum · updated in real-time
          </p>
        </Reveal>
      </div>
    </section>
  );
};
