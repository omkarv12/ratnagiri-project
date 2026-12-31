import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

const SLOTS = {
  all: ["All day", "00:00", "24:00"],
  morning: ["Morning (4 AM - 12 PM)", "04:00", "12:00"],
  afternoon: ["Afternoon (12 - 5 PM)", "12:00", "17:00"],
  evening: ["Evening (5 - 9 PM)", "17:00", "21:00"],
  night: ["Night (9 PM - 4 AM)", "21:00", "04:00"],
};

const inSlot = (t, [, from, to]) => (from < to ? t >= from && t < to : t >= from || t < to);

const to12h = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

export default function BusTimetable({ title, rows, pdfUrl, onClose }) {
  const [query, setQuery] = useState("");
  const [slot, setSlot] = useState("all");

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const q = query.trim().toLowerCase();
  const shown = rows.filter(
    ([t, ...names]) => inSlot(t, SLOTS[slot]) && (!q || names.some((n) => n.toLowerCase().includes(q)))
  );

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/60 p-3" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-2xl bg-white"
      >
        <div className="border-b border-slate-200 p-4">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h2 className="text-lg font-bold text-[#0b3149]">{title}</h2>
            <button onClick={onClose} aria-label="Close" className="text-slate-500 hover:text-slate-800">
              <X size={20} />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <label className="relative min-w-[200px] flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Destination, e.g. Mumbai or मुंबई"
                className="w-full rounded-full border border-slate-300 py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f766e]"
              />
            </label>
            <select
              value={slot}
              onChange={(e) => setSlot(e.target.value)}
              aria-label="Filter by time of day"
              className="rounded-full border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {Object.entries(SLOTS).map(([key, [label]]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            {shown.length} departures. Timings can change, so confirm at the bus stand.
            {pdfUrl && (
              <a href={pdfUrl} target="_blank" rel="noreferrer" className="ml-1 underline">Original PDF</a>
            )}
          </p>
        </div>

        <div className="overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-slate-100 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-4 py-2">Departs</th>
                <th className="px-4 py-2">Destination</th>
                <th className="px-4 py-2">Service</th>
              </tr>
            </thead>
            <tbody>
              {shown.map(([t, mr, en, viaMr, viaEn], i) => (
                <tr key={`${t}-${en}-${i}`} className="border-t border-slate-100">
                  <td className="whitespace-nowrap px-4 py-2 font-semibold">{to12h(t)}</td>
                  <td className="px-4 py-2">{en}<span className="block text-xs text-slate-500">{mr}</span></td>
                  <td className="px-4 py-2 text-slate-600">{viaEn}<span className="block text-xs text-slate-400">{viaMr}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {!shown.length && <p className="p-6 text-center text-sm text-slate-500">No buses match your search.</p>}
        </div>
      </div>
    </div>
  );
}
