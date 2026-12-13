import { Header } from "./Header";
import { Slider } from "./Slider";
import { Footer } from "./Footer";
import React, { useEffect, useState } from "react";
import { WaveBackground } from "./WaveBackground";
import {useLocation} from "react-router-dom";

interface LayoutRouteProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutRouteProps) {
  const { pathname } = useLocation();
  const [intro, setIntro] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (!intro) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const finish = () => setIntro(false);

    // Abertura de dois segundos
    const timer = window.setTimeout(finish, 2000);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => { if (motion.matches) finish(); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") finish(); };
    motion.addEventListener("change", onMotionChange);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      motion.removeEventListener("change", onMotionChange);
      window.removeEventListener("keydown", onKey);
    };
  }, [intro]);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={`site-experience ${intro ? "is-intro" : "is-ready"}`}>
      <div className="wave-scene" aria-hidden="true"><WaveBackground /></div>
      <div className="site-content pr-[14px]" inert={intro} aria-hidden={intro}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main id="page-content" className="min-h-screen min-h-dvh shrink-0 pt-20"><div className={`mx-auto w-full space-y-14 px-4 pt-5 pb-8 ${pathname === "/contato" ? "max-w-4xl md:px-8" : "max-w-[1440px] md:px-6"}`}>{children}</div></main>
        <Footer />
      </div>
      <Slider />
      </div>
    </div>
  );
}
