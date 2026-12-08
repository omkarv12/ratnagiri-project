// src/config/navMenus.js

/* ------------------------------------------------------------------ */
/*  1. About Us (sketch: About → Society, Economy, Governance)         */
/* ------------------------------------------------------------------ */

export const ABOUT_US_MENU = {
  label: "About Us",
  route: "/about", // placeholder: change when this page exists
  children: [
    { label: "About", route: "/about" },
    { label: "Society", route: "/society" },
    { label: "Economy", route: "/economy" },
    { label: "Governance", route: "/good-governance" },
  ],
};

/* ------------------------------------------------------------------ */
/*  2. Plan Your Trip                                                  */
/*     Plan Your Trip, Geography (flyout), Discover Your Stay          */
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
/*  3. Experiences                                                     */
/*     Local Experience opens a flyout: Society, Economy, Governance   */
/* ------------------------------------------------------------------ */

export const LOCAL_EXPERIENCE_MENU = {
  label: "Local Experience",
  route: "/experiences/local-experiences", // placeholder: change when this page exists
  children: [
    { label: "Society", route: "/society" },
    { label: "Economy", route: "/economy" },
    { label: "Good Governance", route: "/good-governance" },
  ],
};

export const EXPERIENCES_MENU = {
  label: "Experiences",
  route: "/dashboard#experiences",
  children: [
    { label: "Upcoming Events", route: "/experiences/upcoming-events" },
    LOCAL_EXPERIENCE_MENU,
  ],
};

/* ------------------------------------------------------------------ */
/*  4. Stories (unchanged)                                             */
/*     Read Stories  → /stories                                        */
/*     Video Stories → the Videos block on the dashboard               */
/*     Reels         → /stories/reels                                  */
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
/*     Travel Handbook                                                 */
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
    // No Travel Agents / Travel Handbook pages yet: placeholder routes.
    { label: "Travel Agents", route: "/plan-your-trip/travel-agents" },
    { label: "Travel Handbook", route: "/plan-your-trip/travel-handbook" },
  ],
};

/* ------------------------------------------------------------------ */
/*  Kept only so files that still import this don't break.             */
/*  Not in MENUS below, so it doesn't show in the nav.                 */
/* ------------------------------------------------------------------ */

export const STORIES_MENU = BLOGS_MENU;

/* ------------------------------------------------------------------ */
/*  The header, sidebar, search and Resources page use this list,      */
/*  in this order. (DashboardLayout adds "Home" first unless           */
/*  NAV_ITEMS = MENUS.)                                                */
/* ------------------------------------------------------------------ */

export const MENUS = [
  ABOUT_US_MENU,
  PLAN_MENU,
  EXPERIENCES_MENU,
  BLOGS_MENU,
  RESOURCES_MENU,
];