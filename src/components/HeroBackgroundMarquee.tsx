// Single full-bleed hero background with a 3D parallax tilt effect.
// The image reacts subtly to mouse movement (and to scroll on touch devices)
// to create depth, while overlay gradients keep foreground copy readable.
import { useEffect, useRef } from "react";
import heroBg from "@/assets/hero-3d.jpg";

export const HeroBackgroundMarquee = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    const glare = glareRef.current;
    if (!wrap || !img || !glare) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      const rotY = currentX * 6; // degrees
      const rotX = -currentY * 6;
      const tx = currentX * -20;
      const ty = currentY * -20;
      img.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) translate3d(${tx}px, ${ty}px, 0) scale(1.08)`;
      glare.style.background = `radial-gradient(600px circle at ${50 + currentX * 30}% ${50 + currentY * 30}%, hsl(var(--primary-glow) / 0.18), transparent 60%)`;
      raf = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    // Scroll-based parallax (works on touch + adds depth on scroll)
    const onScroll = () => {
      const rect = wrap.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));
      targetY = Math.max(targetY, progress * 0.6);
    };

    wrap.addEventListener("mousemove", onMove);
    wrap.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("mousemove", onMove);
      wrap.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="pointer-events-auto absolute inset-0 z-0 overflow-hidden [perspective:1200px]"
    >
      <img
        ref={imgRef}
        src={heroBg}
        alt=""
        width={1920}
        height={1280}
        loading="eager"
        className="absolute inset-0 h-full w-full origin-center object-cover transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: "perspective(1200px) scale(1.08)" }}
      />

      {/* Animated glare that follows the cursor */}
      <div ref={glareRef} className="pointer-events-none absolute inset-0" />

      {/* Color + readability overlays — kept light so the 3D image stays visible */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/15 via-transparent to-primary-glow/10 mix-blend-screen" />
      {/* Left-side text legibility scrim only — image stays vivid on the right */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-background/85 via-background/40 to-transparent sm:w-[70%] lg:w-[55%] lg:from-background/75 lg:via-background/25" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
};
