import { useEffect, useState, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  MapPin, Clock, Wallet, CalendarDays, Phone, X, Check,
  ChevronRight, ChevronLeft, Images,
} from "lucide-react";
import MiniCalendar from "./MiniCalendar";
import { EXPERIENCES, EXPERIENCE_LIST } from "../config/experienceConfig";
import { experiencesApi, toHighlightList, toImageList } from "../api/experiencesApi";

// Events calendar page (see App.jsx)
const CALENDAR_PATH = "/experiences/upcoming-events";

// Which meta fields to show, in order, with their icon.
const META = [
  { key: "location", icon: MapPin },
  { key: "duration", icon: Clock },
  { key: "price", icon: Wallet },
  { key: "season", icon: CalendarDays },
];

export default function LocalExperiences() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState(null);
  const track = useRef(null);
  const { hash } = useLocation();

  const load = useCallback(() => {
    setLoading(true);
    setFailed(false);
    // Fetch all three lists together; one failing doesn't hide the others
    Promise.allSettled(
      EXPERIENCE_LIST.map((exp) => experiencesApi.list(exp.slug))
    ).then((results) => {
      setItems(
        results.flatMap((r, i) =>
          r.status === "fulfilled" && Array.isArray(r.value)
            ? r.value.map((item) => ({ ...item, category: EXPERIENCE_LIST[i].slug }))
            : []
        )
      );
      setFailed(results.some((r) => r.status === "rejected"));
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Modal: close on Escape, lock page scroll while open
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected]);

  // Keep the section in view for /dashboard#experiences after data loads
  useEffect(() => {
    if (!loading && hash === "#experiences") {
      document.getElementById("experiences")?.scrollIntoView({ block: "start" });
    }
  }, [loading, hash]);

  const slide = (dir) =>
    track.current?.scrollBy({
      left: dir * track.current.clientWidth * 0.8,
      behavior: "smooth",
    });

  const arrow =
    "w-10 h-10 rounded-full bg-white ring-1 ring-slate-200 hover:ring-[#B4532A] text-slate-700 flex items-center justify-center";

  return (
    <section id="experiences" className="font-body scroll-mt-24 bg-[#e2eeeb] px-5 sm:px-10 lg:px-16 py-12">
      <style>{`
        .xp-card { box-shadow: 0 10px 28px -14px rgba(15,23,42,.22); transition: transform .35s ease, box-shadow .35s ease; }
        .xp-card:hover { transform: translateY(-4px); }
        @keyframes xpModalIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .xp-modal { animation: xpModalIn .25s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .xp-modal { animation: none; }
          .xp-card, .xp-card:hover { transition: none; transform: none; }
        }
      `}</style>

      <div className="max-w-[1280px] mx-auto grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#12343b]">Local experience</h2>
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-[#b4472e]" />
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => slide(-1)} aria-label="Previous experiences" className={arrow}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={() => slide(1)} aria-label="Next experiences" className={arrow}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {loading && <p className="text-sm text-slate-500">Loading experiences…</p>}

        {!loading && failed && (
          <p className="mb-3 text-sm text-red-600">
            Some experiences couldn't load.{" "}
            <button type="button" onClick={load} className="underline">Try again</button>
          </p>
        )}

        {!loading && !failed && items.length === 0 && (
          <p className="text-sm text-slate-500">No experiences listed yet.</p>
        )}

        <div ref={track} className="flex snap-x snap-mandatory gap-6 overflow-x-auto py-2">
          {items.map((item) => (
            <div key={`${item.category}-${item.id}`} className="flex w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[47%] xl:w-[32%]">
              <ItemCard item={item} config={EXPERIENCES[item.category]} onOpen={() => setSelected(item)} />
            </div>
          ))}
        </div>
        </div>

        <MiniCalendar calendarPath={CALENDAR_PATH} />
      </div>

      {selected && (
        <DetailModal item={selected} config={EXPERIENCES[selected.category]} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */

function MetaRow({ item, config, size = "sm" }) {
  const rows = META.filter((m) => item[m.key]);
  if (!rows.length) return null;
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1.5 ${size === "sm" ? "text-xs" : "text-sm"} text-slate-500`}>
      {rows.slice(0, size === "sm" ? 2 : 4).map(({ key, icon: Icon }) => (
        <li key={key} className="flex items-center gap-1.5">
          <Icon size={size === "sm" ? 13 : 15} className="text-[#B4532A] shrink-0" />
          <span className="sr-only">{config.labels[key]}: </span>
          {item[key]}
        </li>
      ))}
    </ul>
  );
}

function ItemCard({ item, config, onOpen }) {
  const imgs = toImageList(item.images, item.image_url);

  return (
    <button
      onClick={onOpen}
      className="xp-card group w-full text-left rounded-xl bg-white overflow-hidden flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B4532A]"
    >
      <div className="relative h-52 bg-slate-100 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${imgs[0] || config.cover})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        {imgs.length > 1 && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/55 text-white text-xs font-semibold px-2 py-1">
            <Images size={12} aria-hidden="true" />
            <span className="sr-only">Photos: </span>
            {imgs.length}
          </span>
        )}
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-lg text-slate-900 leading-snug mb-1.5">{item.title}</h3>
        {item.summary && (
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-3">{item.summary}</p>
        )}
        <div className="mt-auto pt-2 flex items-end justify-between gap-3">
          <MetaRow item={item} config={config} />
          <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#B4532A]">
            Details
            <ChevronRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </button>
  );
}

/* ------------------------------------------------------------------ */

/** Sliding photo carousel that fills its (relatively positioned) parent. */
function Carousel({ images, title }) {
  const n = images.length;
  const [i, setI] = useState(0);
  const touchX = useRef(null);
  const go = useCallback((d) => setI((c) => (c + d + n) % n), [n]);

  useEffect(() => {
    if (n < 2) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [n, go]);

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null || n < 2) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div
        className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${i * 100}%)` }}
      >
        {images.map((src, idx) => (
          <div
            key={`${src}-${idx}`}
            role="img"
            aria-label={`${title}, photo ${idx + 1} of ${n}`}
            className="h-full w-full shrink-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

      {n > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-4 right-5 flex gap-1.5">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Go to photo ${idx + 1}`}
                aria-current={idx === i}
                className={`h-2 rounded-full transition-all ${
                  idx === i ? "w-5 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function DetailModal({ item, config, onClose }) {
  const highlights = toHighlightList(item.highlights);
  const metaRows = META.filter((m) => item[m.key]);
  const images = toImageList(item.images, item.image_url);
  const slides = images.length ? images : [config.cover];

  return (
    <div className="fixed inset-0 z-50 bg-white">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        className="xp-modal relative h-full w-full overflow-y-auto"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="fixed top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X size={20} />
        </button>

        <div className="relative h-[50vh] min-h-[300px] sm:h-[60vh] bg-slate-100">
          <Carousel images={slides} title={item.title} />
          <h2 className="absolute bottom-6 left-5 sm:left-12 right-24 font-display text-3xl sm:text-5xl text-white leading-tight pointer-events-none">
            {item.title}
          </h2>
        </div>

        <div className="mx-auto max-w-4xl px-5 sm:px-8 py-8 sm:py-12">
          {metaRows.length > 0 && (
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 mb-6 border-b border-slate-100">
              {metaRows.map(({ key, icon: Icon }) => (
                <div key={key}>
                  <dt className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                    <Icon size={13} className="text-[#B4532A]" />
                    {config.labels[key]}
                  </dt>
                  <dd className="text-sm font-semibold text-slate-800">{item[key]}</dd>
                </div>
              ))}
            </dl>
          )}

          {(item.description || item.summary) && (
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line max-w-prose">
              {item.description || item.summary}
            </p>
          )}

          {highlights.length > 0 && (
            <div className="mt-6">
              <h3 className="font-display text-lg text-slate-900 mb-3">What to expect</h3>
              <ul className="space-y-2">
                {highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                      <Check size={12} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.contact && (
            <div className="mt-7 flex flex-wrap items-center gap-3 rounded-xl bg-amber-50 p-4">
              <Phone size={16} className="text-[#B4532A] shrink-0" />
              <p className="text-sm text-slate-700">
                To book, contact{" "}
                <span className="font-semibold text-slate-900">{item.contact}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}