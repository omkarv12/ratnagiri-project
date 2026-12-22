import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Bus, Car, CreditCard, Footprints, Home, Map as MapIcon, MapPin, Users, UtensilsCrossed } from "lucide-react";
import StayImg from "../assets/Stay.jpg";
import DestinationsImg from "../assets/Destinations.jpg";
import CultureImg from "../assets/Culture.jpg";
import GuidesImg from "../assets/Guides.jpg";

// EDIT: page links. Check that food, walks and community exist in your router.
const ROUTES = {
  locations: "/about/geography/places",
  stay: "/experiences/discover-your-stay",
  map: "/map",
  food: "/experiences/kokani-food",
  walks: "/experiences/guided-walks",
  community: "/experiences/community",
};

// First row. "Local resources" has no route: it opens the list below the row.
const ESSENTIALS = [
  { key: "locations", title: "Locations", hint: "Beaches, forts and temples", icon: MapPin, image: DestinationsImg },
  { key: "stay", title: "Homestays", hint: "Stay with local families", icon: Home, image: StayImg },
  { key: "map", title: "Interactive map", hint: "Find places around you", icon: MapIcon },
  { key: "resources", title: "Local resources", hint: "Buses, drivers and ATMs", icon: BookOpen },
];

// Second row. Add photos by importing them and setting `image`.
const EXPERIENCES = [
  { key: "food", title: "Kokani food", hint: "Home-style meals and local flavours", icon: UtensilsCrossed },
  { key: "walks", title: "Guided walks", hint: "Explore with someone who knows the way", icon: Footprints, image: GuidesImg },
  { key: "community", title: "Community interaction", hint: "Meet artisans, farmers and fishing families", icon: Users, image: CultureImg },
];

// EDIT: replace these samples with your verified data. `phone` is optional.
const RESOURCES = {
  bus: { label: "Buses", icon: Bus, items: [{ name: "Add bus route", detail: "Stand, timings and frequency", phone: "" }] },
  drivers: { label: "Drivers", icon: Car, items: [{ name: "Add driver name", detail: "Vehicle type and area served", phone: "" }] },
  atms: { label: "ATMs", icon: CreditCard, items: [{ name: "Add bank ATM", detail: "Address and nearest landmark", phone: "" }] },
};

function Card({ item, onClick, expanded }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      aria-controls={expanded === undefined ? undefined : "local-resources"}
      className={`flex h-full w-full flex-col overflow-hidden rounded-2xl border-2 bg-white text-left transition hover:border-[#0f5c63] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5c63] ${
        expanded ? "border-[#0f5c63]" : "border-transparent"
      }`}
    >
      {item.image ? (
        <img src={item.image} alt="" className="h-40 w-full object-cover" />
      ) : (
        <span className="flex h-40 w-full items-center justify-center bg-[#0f5c63] text-[#f6c66a]">
          <Icon size={48} aria-hidden="true" />
        </span>
      )}
      <span className="block p-4">
        <span className="flex items-center gap-2 font-display text-xl font-semibold text-[#12343b]">
          <Icon size={20} aria-hidden="true" className="shrink-0 text-[#b4472e]" />
          {item.title}
        </span>
        <span className="mt-1 block text-sm text-slate-600">{item.hint}</span>
      </span>
    </button>
  );
}

function ResourceList() {
  const [tab, setTab] = useState("bus");
  return (
    <div id="local-resources" className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap gap-2">
        {Object.entries(RESOURCES).map(([id, { label, icon: Icon }]) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
              tab === id ? "bg-[#0f5c63] text-white" : "bg-[#e5f0ee] text-[#12343b]"
            }`}
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-slate-200">
        {RESOURCES[tab].items.map((r) => (
          <li key={r.name} className="flex flex-wrap items-center justify-between gap-2 py-3">
            <span>
              <span className="block font-semibold text-[#12343b]">{r.name}</span>
              <span className="block text-sm text-slate-600">{r.detail}</span>
            </span>
            {r.phone && (
              <a href={`tel:${r.phone}`} className="text-sm font-semibold text-[#b4472e] underline">
                {r.phone}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ExperiencesMosaic() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <section id="experiences" className="relative z-10 scroll-mt-24 bg-[#e5f0ee] px-5 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5">
        <h2 className="font-display text-3xl font-semibold text-[#12343b]">Explore</h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ESSENTIALS.map((item) => (
            <Card
              key={item.key}
              item={item}
              expanded={item.key === "resources" ? open : undefined}
              onClick={() => (item.key === "resources" ? setOpen(!open) : navigate(ROUTES[item.key]))}
            />
          ))}
        </div>

        {open && <ResourceList />}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {EXPERIENCES.map((item) => (
            <Card key={item.key} item={item} onClick={() => navigate(ROUTES[item.key])} />
          ))}
        </div>
      </div>
    </section>
  );
}