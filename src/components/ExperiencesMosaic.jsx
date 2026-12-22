import { useNavigate } from "react-router-dom";
import { BookOpen, Footprints, Home, Map as MapIcon, MapPin, Users, UtensilsCrossed } from "lucide-react";
import StayImg from "../assets/Stay.jpg";
import DestinationsImg from "../assets/Destinations.jpg";
import CultureImg from "../assets/Culture.jpg";
import GuidesImg from "../assets/Guides.jpg";
import FoodImg from "../assets/Kokani-Food.jpg";

// EDIT: page links. Check that food, walks and community exist in your router.
const ROUTES = {
  locations: "/about/geography/places",
  stay: "/experiences/discover-your-stay",
  map: "/map",
  resources: "/transport-facilities", // src/pages/TransportFacilities.jsx
  food: "/experiences/kokani-food",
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
      className="flex h-full w-full flex-col overflow-hidden rounded-2xl border-2 bg-white text-left transition hover:border-[#0f5c63] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5c63] border-transparent"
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

// OpenStreetMap embed, no API key needed. bbox = west,south,east,north
const MAP_SRC = "https://www.openstreetmap.org/export/embed.html?bbox=72.8,16.5,74.0,18.1&layer=mapnik";

function MapCard({ item, onClick }) {
  const Icon = item.icon;
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border-2 border-transparent bg-white">
      <iframe title="Map of Ratnagiri district" src={MAP_SRC} loading="lazy" className="h-40 w-full border-0" />
      <button type="button" onClick={onClick} className="block p-4 text-left hover:bg-[#f3f8f7]">
        <span className="flex items-center gap-2 font-display text-xl font-semibold text-[#12343b]">
          <Icon size={20} aria-hidden="true" className="shrink-0 text-[#b4472e]" />
          {item.title}
        </span>
        <span className="mt-1 block text-sm text-slate-600">Open the full map</span>
      </button>
    </div>
  );
}

export default function ExperiencesMosaic() {
  const navigate = useNavigate();

  return (
    <section id="experiences" className="relative z-10 scroll-mt-24 bg-[#e5f0ee] px-5 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5">
        <h2 className="font-display text-3xl font-semibold text-[#12343b]">Explore</h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ESSENTIALS.map((item) => {
            const Tile = item.key === "map" ? MapCard : Card;
            return <Tile key={item.key} item={item} onClick={() => navigate(ROUTES[item.key])} />;
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {EXPERIENCES.map((item) => (
            <Card key={item.key} item={item} onClick={() => navigate(ROUTES[item.key])} />
          ))}
        </div>
      </div>
    </section>
  );
}