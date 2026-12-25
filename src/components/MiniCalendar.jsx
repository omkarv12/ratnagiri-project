import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import API_BASE_URL from "../config";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const toKey = (y, m, d) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

export default function MiniCalendar({ calendarPath }) {
  const now = new Date();
  const todayKey = toKey(now.getFullYear(), now.getMonth(), now.getDate());
  const [view, setView] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [events, setEvents] = useState([]);
  const [selected, setSelected] = useState(todayKey);

  // Same endpoint as the full calendar page
  useEffect(() => {
    let cancelled = false;
    setEvents([]);
    fetch(`${API_BASE_URL}/api/events?year=${view.y}&month=${view.m + 1}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => !cancelled && setEvents(Array.isArray(data) ? data : []))
      .catch(() => !cancelled && setEvents([]));
    return () => {
      cancelled = true;
    };
  }, [view]);

  const move = (step) => {
    const d = new Date(view.y, view.m + step, 1);
    const isCurrent = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    setView({ y: d.getFullYear(), m: d.getMonth() });
    setSelected(isCurrent ? todayKey : toKey(d.getFullYear(), d.getMonth(), 1));
  };

  const dateOf = (e) => String(e.event_date).slice(0, 10);
  const firstDay = new Date(view.y, view.m, 1).getDay();
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const title = new Date(view.y, view.m).toLocaleString("en-IN", { month: "long", year: "numeric" });
  const dayEvents = events.filter((e) => dateOf(e) === selected);
  const nav = "flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/30";

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#0f5c63]/15">
      <div className="flex items-center justify-between bg-[#12343b] px-4 py-3 text-white">
        <button type="button" onClick={() => move(-1)} aria-label="Previous month" className={nav}>
          <ChevronLeft size={16} />
        </button>
        <h3 className="text-sm font-bold">{title}</h3>
        <button type="button" onClick={() => move(1)} aria-label="Next month" className={nav}>
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 p-3 text-center text-sm">
        {WEEKDAYS.map((w) => (
          <span key={w} className="text-[11px] font-bold text-slate-400">{w}</span>
        ))}
        {Array.from({ length: firstDay }, (_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const key = toKey(view.y, view.m, i + 1);
          const has = events.some((e) => dateOf(e) === key);
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              aria-pressed={selected === key}
              aria-label={has ? `${key}, has events` : key}
              className={`relative rounded-lg py-1.5 ${
                selected === key ? "bg-[#12343b] text-white" : "hover:bg-slate-100"
              } ${key === todayKey ? "font-extrabold underline" : ""}`}
            >
              {i + 1}
              {has && (
                <span className="absolute bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#b4472e]" />
              )}
            </button>
          );
        })}
      </div>

      <ul className="max-h-24 min-h-[3rem] overflow-y-auto border-t border-slate-100 px-4 py-2 text-sm text-slate-700">
        {dayEvents.length === 0 && <li className="text-slate-400">No events on this date.</li>}
        {dayEvents.map((e) => (
          <li key={e.id} className="truncate">• {e.title}</li>
        ))}
      </ul>

      <div className="mt-auto flex gap-2 p-3">
        <Link to={`${calendarPath}#contribute`} className="flex-1 rounded-full py-2 text-center text-sm font-semibold text-[#12343b] ring-1 ring-slate-300">
          Contribute
        </Link>
        <Link to={calendarPath} className="flex-1 rounded-full bg-[#b4472e] py-2 text-center text-sm font-semibold text-white">
          View Calendar
        </Link>
      </div>
    </div>
  );
}
