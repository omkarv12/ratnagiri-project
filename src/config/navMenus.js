// src/config/navMenus.js

/* ------------------------------------------------------------------ */
/*  Helpers for the Explore mega menu (kept, but not in the nav)       */
/* ------------------------------------------------------------------ */

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const exploreCategory = (key, label, places) => ({
  label,
  route: `/explore/${key}`,
  children: [
    ...places.map((p) => ({ label: p, route: `/explore/${key}/${slug(p)}` })),
    { label: `View all ${label}`, route: `/explore/${key}` },
  ],
});

export const EXPLORE_MENU = {
  label: "Explore",
  route: "/about/geography/places",
  children: [
    exploreCategory("nature", "Nature", [
      "Ganpatipule Beach", "Aare-Ware Beach", "Bhatye Beach", "Guhagar Beach",
      "Kelshi Beach", "Anjarle Beach", "Murud-Karde Beach", "Marleshwar Waterfall",
    ]),
    exploreCategory("heritage", "Heritage", [
      "Ratnadurg Fort", "Jaigad Fort", "Purnagad Fort", "Suvarnadurg Fort",
      "Thibaw Palace", "Lokmanya Tilak Birthplace", "Patit Pavan Mandir", "Konkan Petroglyphs",
    ]),
    exploreCategory("wildlife", "Wildlife", [
      "Velas Turtle Conservation", "Anjarle Turtle Nesting", "Kelshi Turtle Nesting",
      "Karde Dolphin Safari", "Creek Birdwatching", "Mangrove Safari",
    ]),
    exploreCategory("spirituality", "Spirituality", [
      "Ganpatipule Ganesh Temple", "Marleshwar Temple", "Velneshwar Temple",
      "Parshuram Temple", "Dashabhuja Ganesh Temple", "Ratnadurg Bhagwati Temple",
      "Karneshwar Temple", "Pawas Swami Swaroopanand",
    ]),
  ],
};

/* ------------------------------------------------------------------ */
/*  1. About Us  (sketch: About → Society, Economy, Governance)        */
/* ------------------------------------------------------------------ */

export const ABOUT_US_MENU = {
  label: "About Us",
  route: "/about",
  children: [
    { label: "About", route: "/about" },
    { label: "Society", route: "/society" },
    { label: "Economy", route: "/economy" },
    { label: "Governance", route: "/good-governance" },
  ],
};

/* ------------------------------------------------------------------ */
/*  2. Plan Your Trip  (sketch: Plan your trip, Geography → ..., Stay) */
/* ------------------------------------------------------------------ */

export const GEOGRAPHY_MENU = {
  label: "Geography",
  route: "/about/geography/places",
  children: [
    { label: "Places", route: "/about/geography/places" },
    { label: "Hidden Paths", route: "/experiences/hidden-paths" },
    { label: "Explore Villages", route: "/experiences/explore-villages" },
    { label: "Itineraries", route: "/experiences/itineraries" },
    { label: "Circuits", route: "/experiences/circuits" },
  ],
};

export const PLAN_MENU = {
  label: "Plan Your Trip",
  route: "/plan-your-trip",
  children: [
    { label: "Plan Your Trip", route: "/plan-your-trip" },
    GEOGRAPHY_MENU,
    { label: "Discover Your Stay", route: "/experiences/discover-your-stay" },
  ],
};

/* ------------------------------------------------------------------ */
/*  3. Experiences  (sketch: Upcoming Events, Local Experience)        */
/* ------------------------------------------------------------------ */

export const EXPERIENCES_MENU = {
  label: "Experiences",
  route: "/dashboard#experiences",
  children: [
    { label: "Upcoming Events", route: "/experiences/upcoming-events" },
    // Placeholder route: change when the page exists.
    { label: "Local Experience", route: "/experiences/local-experiences" },
  ],
};

/* ------------------------------------------------------------------ */
/*  4. Stories (unchanged)                                             */
/* ------------------------------------------------------------------ */

export const BLOGS_MENU = {
  label: "Stories",
  route: "/stories",
  children: [
    { label: "Read Stories", route: "/stories" },
    { label: "Video Stories", route: "/dashboard#stories" },
    { label: "Reels", route: "/stories/reels" },
  ],
};

/* ------------------------------------------------------------------ */
/*  5. Resources: existing items + Tourist Guides, Travel Agents,      */
/*     Travel Handbook (nothing else added)                            */
/* ------------------------------------------------------------------ */

export const RESOURCES_MENU = {
  label: "Resources",
  route: "/resources",
  children: [
    { label: "Medical Facilities", route: "/medical-facilities" },
    { label: "Police Stations", route: "/police-stations" },
    { label: "Transport Facilities", route: "/resources/transport-facilities" },
    { label: "Do's / Don'ts", route: "/resources/dos-and-donts" },
    { label: "Tourist Guides", route: "/guides" },
    // Placeholder routes: no pages yet.
    { label: "Travel Agents", route: "/plan-your-trip/travel-agents" },
    { label: "Travel Handbook", route: "/plan-your-trip/travel-handbook" },
  ],
};

/* Kept so older imports don't break. Not in MENUS. */
export const STORIES_MENU = BLOGS_MENU;

/* ------------------------------------------------------------------ */
/*  Header, sidebar, search and the Resources page all use this list.  */
/*  (DashboardLayout adds "Home" first, as in your sketch.)            */
/* ------------------------------------------------------------------ */

export const MENUS = [ABOUT_US_MENU, PLAN_MENU, EXPERIENCES_MENU, BLOGS_MENU, RESOURCES_MENU];