import { ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "up" (default) | "left" | "right" | "scale" */
  direction?: "up" | "left" | "right" | "scale";
};

export const Reveal = ({ children, className, delay = 0, direction = "up" }: Props) => {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const hidden = {
    up: "translate-y-8 opacity-0",
    left: "-translate-x-8 opacity-0",
    right: "translate-x-8 opacity-0",
    scale: "scale-95 opacity-0",
  }[direction];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform",
        shown ? "translate-x-0 translate-y-0 scale-100 opacity-100" : hidden,
        className,
      )}
    >
      {children}
    </div>
  );
};
