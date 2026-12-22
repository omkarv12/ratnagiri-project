import { useNavigate } from "react-router-dom";
import { BookOpen, Footprints, Home, Map as MapIcon, MapPin, Users, UtensilsCrossed } from "lucide-react";
import StayImg from "../assets/Stay.jpg";
import DestinationsImg from "../assets/Destinations.jpg";
import CultureImg from "../assets/Community-interaction.jpg";
import GuidesImg from "../assets/Guided-Walks.jpg";
import FoodImg from "../assets/Kokani-Food.jpg";

// EDIT: page links. Check that food, walks and community exist in your router.
const ROUTES = {
  locations: "/about/geography/places",
  stay: "/experiences/discover-your-stay",
  map: "/map",
  resources: "/transport-facilities", // src/pages/TransportFacilities.jsx
  food: "/experiences/konkani-food",
  walks: "/experiences/guided-walks",
  community: "/experiences/community",
};

// First row
const ESSENTIALS = [
  { key: "locations", title: "Locations", hint: "Beaches, forts and temples", icon: MapPin, image: DestinationsImg },
  { key: "stay", title: "Homestays", hint: "Stay with local families", icon: Home, image: StayImg },
  { key: "map", title: "Interactive map", hint: "Find places around you", icon: MapIcon },
  { key: "resources", title: "Local resources", hint: "Buses, drivers and ATMs", icon: BookOpen, image: "/bus-stands/chiplun-depot.jpg" },
];

// Second row. Add photos by importing them and setting `image`.
const EXPERIENCES = [
  { key: "food", title: "Kokani food", hint: "Home-style meals and local flavours", icon: UtensilsCrossed, image: FoodImg },
  { key: "walks", title: "Guided walks", hint: "Explore with someone who knows the way", icon: Footprints, image: GuidesImg },
  { key: "community", title: "Community interaction", hint: "Meet artisans, farmers and fishing families", icon: Users, image: CultureImg },
];

function Card({ item, onClick }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-[#0f5c63]/10 shadow-[0_2px_4px_rgba(18,52,59,0.06),0_16px_32px_-12px_rgba(18,52,59,0.22)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_4px_8px_rgba(18,52,59,0.08),0_28px_48px_-16px_rgba(18,52,59,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f5c63]"
    >
      {item.image ? (
        <span className="block h-52 w-full overflow-hidden">
          <img src={item.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />
        </span>
      ) : (
        <span className="flex h-52 w-full items-center justify-center bg-[#0f5c63] text-[#f6c66a]">
          <Icon size={48} aria-hidden="true" />
        </span>
      )}
      <span className="block px-6 py-5">
        <span className="flex items-center gap-2 font-display text-xl font-semibold text-[#12343b]">
          <Icon size={20} aria-hidden="true" className="shrink-0 text-[#b4472e]" />
          {item.title}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-slate-600">{item.hint}</span>
      </span>
    </button>
  );
}

// OpenStreetMap embed, no API key needed. bbox = west,south,east,north
const MAP_SRC = "https://www.openstreetmap.org/export/embed.html?bbox=72.8,16.5,74.0,18.1&layer=mapnik";

function MapCard({ item, onClick }) {
  const Icon = item.icon;
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-[#0f5c63]/10 shadow-[0_2px_4px_rgba(18,52,59,0.06),0_16px_32px_-12px_rgba(18,52,59,0.22)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_4px_8px_rgba(18,52,59,0.08),0_28px_48px_-16px_rgba(18,52,59,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <iframe title="Map of Ratnagiri district" src={MAP_SRC} loading="lazy" className="h-52 w-full border-0" />
      <button type="button" onClick={onClick} className="block px-6 py-5 text-left hover:bg-[#f3f8f7]">
        <span className="flex items-center gap-2 font-display text-xl font-semibold text-[#12343b]">
          <Icon size={20} aria-hidden="true" className="shrink-0 text-[#b4472e]" />
          {item.title}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-slate-600">Open the full map</span>
      </button>
    </div>
  );
}

export default function ExperiencesMosaic() {
  const navigate = useNavigate();

  return (
    <section id="experiences" className="relative z-10 scroll-mt-24 bg-gradient-to-b from-[#f4f9f8] to-[#e2eeeb] px-5 py-20 lg:py-24 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-[1280px] flex-col">
        <div className="mb-10">
          <h2 className="font-display text-4xl font-semibold text-[#12343b]">Explore</h2>
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-[#b4472e]" />
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ESSENTIALS.map((item) => {
            const Tile = item.key === "map" ? MapCard : Card;
            return <Tile key={item.key} item={item} onClick={() => navigate(ROUTES[item.key])} />;
          })}
        </div>

        <div className="mb-10 mt-20">
          <h2 className="font-display text-4xl font-semibold text-[#12343b]">Local experience</h2>
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-[#b4472e]" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {EXPERIENCES.map((item) => (
            <Card key={item.key} item={item} onClick={() => navigate(ROUTES[item.key])} />
          ))}
        </div>
      </div>
    </section>
  );
}