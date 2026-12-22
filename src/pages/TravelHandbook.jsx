import { useEffect, useRef, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, X } from "lucide-react";

/*
  EDIT HERE
  - Photos: put them in public/handbook/ using the names below.
    A missing photo shows a plain teal cover, so the page still works.
  - Text: each edition has a list of pages: [heading, text].
*/
const EDITIONS = [
  {
    id: "ganpatipule",
    title: "Ganpatipule",
    tagline: "Temple by the sea",
    pages: [
      ["The temple", "The Ganpatipule temple is built around a self-manifested (swayambhu) image of Ganesha and faces the sea. Devotees walk a path around the hill behind it."],
      ["The beach", "A long stretch of sand beside the temple. The currents can be strong, so follow local warnings before entering the water."],
      ["Nearby", "Take the coast road past Aare Ware for wide views of the Arabian Sea."],
    ],
  },
  {
    id: "forts",
    title: "Coastal Forts",
    tagline: "Guardians of the Konkan",
    pages: [
      ["Ratnadurg", "A fort on a headland near Ratnagiri city, known for the Bhagwati temple and its sea views."],
      ["Jaigad", "A coastal fort overlooking the creek where the Shastri river meets the sea."],
      ["Suvarnadurg", "A sea fort off Harnai in Dapoli taluka, reached by boat when conditions allow."],
    ],
  },
  {
    id: "beaches",
    title: "Coastline",
    tagline: "Quiet sands and blue water",
    pages: [
      ["Aare Ware", "Twin beaches seen from the hill road between Ratnagiri and Ganpatipule."],
      ["Guhagar", "A long, calm-looking beach lined with coconut and suru trees."],
      ["Velas", "A village known for olive ridley turtle nesting and hatchling releases, usually in late winter and spring."],
    ],
  },
  {
    id: "waterfalls",
    title: "Waterfalls",
    tagline: "The monsoon trail",
    pages: [
      ["Marleshwar", "A cave temple of Shiva in the Sahyadri hills, with a waterfall close by."],
      ["Savatsada", "A waterfall beside the Mumbai-Goa highway near Chiplun."],
      ["Visit safely", "Rocks are slippery and water can rise quickly. Stay behind barriers and follow local advice."],
    ],
  },
  {
    id: "food",
    title: "Konkani Flavours",
    tagline: "From orchard and sea",
    pages: [
      ["Hapus mango", "Ratnagiri Alphonso is prized across India. The season is roughly April to June."],
      ["On the plate", "Try amboli, ukadiche modak and fresh coastal fish thali."],
      ["To drink", "Sol kadhi, made with kokum and coconut milk, and chilled kokum sharbat."],
    ],
  },
  {
    id: "heritage",
    title: "Ratnagiri Town",
    tagline: "Stories of history",
    pages: [
      ["Tilak birthplace", "The house where Lokmanya Bal Gangadhar Tilak was born is preserved as a memorial."],
      ["Thibaw Palace", "Built for King Thibaw of Burma, who was exiled to Ratnagiri by the British."],
      ["Local life", "Walk the fishing harbour and markets to see the everyday life of the coast."],
    ],
  },
];

const coverOf = (id) => `/handbook/${id}.jpg`;

function Photo({ id }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="absolute inset-0 bg-gradient-to-br from-[#0f5c63] to-[#0b2329]" />;
  return (
    <img
      src={coverOf(id)}
      alt=""
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
    />
  );
}

function Reader({ book, onClose }) {
  const [page, setPage] = useState(0); // 0 = cover
  const total = book.pages.length + 1;
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setPage((p) => Math.min(p + 1, total - 1));
      if (e.key === "ArrowLeft") setPage((p) => Math.max(p - 1, 0));
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, total]);

  const arrow = "flex h-11 w-11 items-center justify-center rounded-full bg-[#0f5c63] text-white transition hover:bg-[#12343b] disabled:opacity-30";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={book.title} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-md overflow-hidden rounded-3xl bg-[#f4f9f8] shadow-2xl">
        <button ref={closeRef} onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#12343b] shadow">
          <X size={18} />
        </button>

        <div className="relative h-[60vh] max-h-[560px] overflow-y-auto">
          {page === 0 ? (
            <div className="relative h-full">
              <Photo id={book.id} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-8 pt-24 text-center text-white">
                <p className="font-display italic">{book.tagline}</p>
                <h2 className="mt-1 font-display text-4xl font-semibold uppercase">{book.title}</h2>
              </div>
            </div>
          ) : (
            <div className="flex min-h-full flex-col justify-center p-10">
              <h2 className="font-display text-3xl font-semibold text-[#12343b]">{book.pages[page - 1][0]}</h2>
              <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-[#b4472e]" />
              <p className="mt-6 text-lg leading-relaxed text-slate-700">{book.pages[page - 1][1]}</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#0f5c63]/10 bg-white px-5 py-3">
          <button className={arrow} onClick={() => setPage(page - 1)} disabled={page === 0} aria-label="Previous page">
            <ChevronLeft size={22} />
          </button>
          <span className="text-sm text-slate-500">Page {page + 1} of {total}</span>
          <button className={arrow} onClick={() => setPage(page + 1)} disabled={page === total - 1} aria-label="Next page">
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TravelHandbook() {
  const [open, setOpen] = useState(null);
  const row = useRef(null);
  const slide = (d) => row.current?.scrollBy({ left: d * 330, behavior: "smooth" });
  const side = "flex h-11 w-11 items-center justify-center rounded-full border border-[#0f5c63] text-[#0f5c63] transition hover:bg-[#0f5c63] hover:text-white";

  return (
    <main className="bg-gradient-to-b from-[#f4f9f8] to-[#e2eeeb] py-16 lg:py-24">
      <header className="mx-auto max-w-3xl px-5 text-center">
        <p className="flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-[0.18em] text-[#b4472e]">
          <span className="h-px w-12 bg-[#b4472e]" /> Digital editions <span className="h-px w-12 bg-[#b4472e]" />
        </p>
        <h1 className="mt-5 font-display text-4xl font-semibold text-[#12343b] sm:text-6xl">Ratnagiri Travel Handbook</h1>
        <p className="mt-2 font-display text-2xl italic text-[#0f5c63]">(Digital Coffee Table Book)</p>
        <p className="mt-5 text-lg leading-relaxed text-slate-600">
          Picture books on the forts, shrines, coast, food and everyday life of Ratnagiri.
        </p>
      </header>

      <div ref={row} className="mx-auto mt-12 flex max-w-[1400px] snap-x gap-7 overflow-x-auto px-6 pb-8">
        {EDITIONS.map((b) => (
          <button
            key={b.id}
            onClick={() => setOpen(b)}
            aria-label={`Open ${b.title}`}
            className="group relative h-[450px] w-[300px] shrink-0 snap-start overflow-hidden rounded-3xl text-white shadow-[0_16px_32px_-12px_rgba(18,52,59,0.4)] transition duration-300 hover:-translate-y-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f5c63]"
          >
            <Photo id={b.id} />
            <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#b4472e] px-4 py-1.5 text-xs font-bold uppercase">
              <BookOpen size={14} aria-hidden="true" /> Read
            </span>
            <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-black/85 to-transparent p-6 pt-24 text-center">
              <span className="block font-display italic">{b.tagline}</span>
              <span className="mt-1 block font-display text-3xl font-semibold uppercase leading-tight">{b.title}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-3">
        <button className={side} onClick={() => slide(-1)} aria-label="Scroll left"><ChevronLeft size={22} /></button>
        <button className={side} onClick={() => slide(1)} aria-label="Scroll right"><ChevronRight size={22} /></button>
      </div>

      {open && <Reader book={open} onClose={() => setOpen(null)} />}
    </main>
  );
}
