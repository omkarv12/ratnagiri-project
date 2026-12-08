import { useEffect, useRef, useState } from "react";

/*
  Hero: one full-screen video, no tabs, no text or buttons on top of it.
  - First visit in a session: a plain white "Welcome to Ratnagiri" screen shows
    while the video loads, then it fades away and the video plays.
  - After that: just the video.

  VIDEO: put the file in the project's public/ folder and set the name below.
*/
const HERO_VIDEO = "/hero-beaches.mp4";
const HERO_POSTER = ""; // optional, e.g. "/hero-poster.jpg"

// The welcome screen stays at least this long (ms), even if the video is ready sooner.
const WELCOME_MIN_MS = 2200;
// If the video never loads, the welcome screen still goes away after this long (ms).
const WELCOME_MAX_MS = 8000;
const SEEN_KEY = "rt-welcome-seen";

function alreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export default function HeroVideoTabs() {
  const videoRef = useRef(null);

  // ---- Welcome screen ----
  const [showWelcome, setShowWelcome] = useState(() => !alreadySeen()); // mounted?
  const [welcomeOut, setWelcomeOut] = useState(false); // fading out?
  const [videoReady, setVideoReady] = useState(false);
  const [minDone, setMinDone] = useState(alreadySeen());
  const [maxDone, setMaxDone] = useState(false);

  useEffect(() => {
    if (!showWelcome) return undefined;
    const a = setTimeout(() => setMinDone(true), WELCOME_MIN_MS);
    const b = setTimeout(() => setMaxDone(true), WELCOME_MAX_MS);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [showWelcome]);

  // The video may already be loaded by the time React attaches the listener.
  useEffect(() => {
    const v = videoRef.current;
    if (v && v.readyState >= 2) setVideoReady(true);
  }, []);

  useEffect(() => {
    if (!showWelcome) return undefined;
    if (minDone && (videoReady || maxDone)) {
      setWelcomeOut(true);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
      const t = setTimeout(() => setShowWelcome(false), 800);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [showWelcome, minDone, videoReady, maxDone]);

  // Restart the video from 0 the moment the welcome screen starts to fade,
  // so people see it from the beginning.
  useEffect(() => {
    if (!welcomeOut) return;
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    }
  }, [welcomeOut]);

  return (
    // -mt-20 slides the hero under the transparent header (header is h-20 at the top)
    <section className="relative -mt-20 h-svh max-h-[1000px] min-h-[600px] w-full overflow-hidden bg-[color:var(--rt-ink-deep)]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        poster={HERO_POSTER || undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        onLoadedData={() => setVideoReady(true)}
        onError={() => setVideoReady(true)}
      />

      {/* soft shade at the top only, so the header links stay readable */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/45 to-transparent" />

      {/* Welcome screen: plain white, shown until the video is ready */}
      {showWelcome && (
        <div
          aria-hidden={welcomeOut}
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center bg-white px-6 text-center transition-opacity duration-700 ease-out ${
            welcomeOut ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <p className="rt-welcome-line font-display text-2xl font-semibold uppercase tracking-[0.18em] text-[color:var(--rt-ink)] sm:text-4xl">
            Welcome to
          </p>
          <h1 className="rt-welcome-line rt-welcome-line-2 mt-1 font-display text-5xl font-semibold uppercase tracking-[0.14em] text-[color:var(--rt-ink)] sm:text-7xl lg:text-8xl">
            Ratnagiri
          </h1>
          <style>{`
            @keyframes rt-welcome-in {
              from { opacity: 0; transform: translateY(14px); letter-spacing: .3em; }
              to   { opacity: 1; transform: translateY(0); }
            }
            .rt-welcome-line { animation: rt-welcome-in 1s cubic-bezier(.22,1,.36,1) both; }
            .rt-welcome-line-2 { animation-delay: .25s; }
            @media (prefers-reduced-motion: reduce) { .rt-welcome-line { animation: none; } }
          `}</style>
        </div>
      )}
    </section>
  );
}