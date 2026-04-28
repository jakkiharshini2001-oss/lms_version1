import { useEffect, useState } from "react";
import crest from "@/assets/ou-coe-crest.png";

const SESSION_KEY = "ou_splash_seen";

export const Splash = ({ children }: { children: React.ReactNode }) => {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem(SESSION_KEY) !== "1";
  });
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (!show) return;
    const fade = setTimeout(() => setFadeOut(true), 8000);
    const done = setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      setShow(false);
    }, 8600);
    return () => {
      clearTimeout(fade);
      clearTimeout(done);
    };
  }, [show]);

  return (
    <>
      {children}
      {show && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-primary via-primary to-primary-glow transition-opacity duration-500 ${
            fadeOut ? "opacity-0" : "opacity-100"
          }`}
          aria-hidden={fadeOut}
        >
          {/* decorative rings */}
          <div className="absolute h-[520px] w-[520px] rounded-full border border-primary-foreground/10 animate-pulse" />
          <div className="absolute h-[680px] w-[680px] rounded-full border border-primary-foreground/5" />

          <div className="relative flex flex-col items-center px-6 text-center text-primary-foreground animate-fade-in">
            <div className="flex h-44 w-44 items-center justify-center overflow-hidden rounded-full bg-primary-foreground shadow-elevated ring-4 ring-accent/50 sm:h-52 sm:w-52">
              <img
                src={crest}
                alt="College of Engineering, Osmania University crest"
                className="h-[85%] w-[85%] object-contain"
              />
            </div>
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.35em] text-accent">
              Government of Telangana · Osmania University · Estd. 1917
            </p>
            <h1 className="mt-3 max-w-2xl font-display text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
              Welcome to the Official LMS Portal of Osmania University
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
              Your gateway to semester-wise courses, video lectures, learning materials, and academic support.
            </p>

          </div>

          <style>{`
            @keyframes loader {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(400%); }
            }
          `}</style>
        </div>
      )}
    </>
  );
};

export default Splash;
