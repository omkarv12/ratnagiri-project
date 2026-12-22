import { Link } from "react-router-dom";
import { Landmark, Lock, Mail, MapPin, Phone } from "lucide-react";
// Background photo with the birds
import FooterBg from "../assets/Experience-Bg.jpg";

/*
  Ratnagiri Tourism footer

  EDIT HERE
  - LOGO:    import your logo and set LOGO = Logo.
  - CONTACT: fill in real values. Anything left empty is hidden.
  - SOCIAL:  add your page links. An icon appears only when its link is filled in.
*/

const LOGO = null; // e.g. Logo
const ADMIN_ROUTE = "/admin";

const CONTACT = {
  phone: "",
  email: "",
  address: "", // e.g. "Tourism Office, ..., Ratnagiri, Maharashtra 415612"
  hours: "Monday to Saturday, 10 AM to 6 PM",
};

const HELPLINES = [
  { label: "Emergency", number: "112" },
  { label: "Ambulance", number: "108" },
  { label: "Tourist helpline", number: "1800-11-1363" },
];

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Destinations", to: "/about/geography/places" },
      { label: "Villages", to: "/experiences/explore-villages" },
      { label: "Hidden Paths", to: "/experiences/hidden-paths" },
      { label: "Culture", to: "/about/culture" },
      { label: "Interactive Map", to: "/map" },
    ],
  },
  {
    title: "Experiences",
    links: [
      { label: "Homestays & Hotels", to: "/experiences/discover-your-stay" },
      { label: "Konkani Food", to: "/experiences/konkani-food" },
      { label: "Guided Walks", to: "/experiences/guided-walks" },
      { label: "Festivals & Events", to: "/experiences/upcoming-events" },
      { label: "Stories", to: "/stories" },
    ],
  },
  {
    title: "Plan your visit",
    links: [
      { label: "Plan Your Trip", to: "/plan-your-trip" },
      { label: "Itineraries", to: "/experiences/itineraries" },
      { label: "Transport", to: "/resources/transport-facilities" },
      { label: "Medical Facilities", to: "/medical-facilities" },
      { label: "Police Stations", to: "/police-stations" },
      { label: "Do's and Don'ts", to: "/resources/dos-and-donts" },
    ],
  },
];

/* lucide no longer ships brand icons */
const svg = (children) => () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const FacebookIcon = svg(<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />);
const InstagramIcon = svg(
  <>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </>
);
const YoutubeIcon = svg(
  <>
    <path d="M2.5 17a24 24 0 0 1 0-10 4 4 0 0 1 2.9-2.8C7.7 3.8 12 3.8 12 3.8s4.3 0 6.6.4A4 4 0 0 1 21.5 7a24 24 0 0 1 0 10 4 4 0 0 1-2.9 2.8c-2.3.4-6.6.4-6.6.4s-4.3 0-6.6-.4A4 4 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </>
);

const SOCIAL = [
  { label: "Facebook", href: "", Icon: FacebookIcon },
  { label: "Instagram", href: "", Icon: InstagramIcon },
  { label: "YouTube", href: "", Icon: YoutubeIcon },
];

const linkCls = "text-sm text-white/70 transition hover:text-[#f6c66a]";
const headingCls = "mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#f6c66a]";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = SOCIAL.filter((s) => s.href);

  return (
    <footer
      className="bg-[#12343b] bg-cover bg-center text-white"
      style={{ backgroundImage: `linear-gradient(rgba(18,52,59,0.86), rgba(18,52,59,0.86)), url(${FooterBg})` }}
    >
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-16">
        {/* brand and contact */}
        <div>
          <Link to="/dashboard" aria-label="Ratnagiri Tourism home" className="inline-flex items-center gap-3">
            {LOGO ? (
              <img src={LOGO} alt="" className="h-12 w-auto" />
            ) : (
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#b4472e]">
                <Landmark size={22} aria-hidden="true" />
              </span>
            )}
            <span>
              <span className="block font-display text-xl font-semibold leading-tight">Ratnagiri Tourism</span>
              <span className="block text-sm text-white/60">Konkan, Maharashtra</span>
            </span>
          </Link>

          <div className="mt-4">
            <Link
              to={ADMIN_ROUTE}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 transition hover:border-[#f6c66a] hover:text-[#f6c66a]"
            >
              <Lock size={14} aria-hidden="true" /> Admin Login
            </Link>
          </div>

          <div className="mt-6 space-y-3 text-sm text-white/70">
            {CONTACT.phone && (
              <p className="flex items-center gap-2">
                <Phone size={15} className="shrink-0 text-[#f6c66a]" aria-hidden="true" />
                <a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`} className="hover:text-white">{CONTACT.phone}</a>
              </p>
            )}
            {CONTACT.email && (
              <p className="flex items-center gap-2">
                <Mail size={15} className="shrink-0 text-[#f6c66a]" aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-white">{CONTACT.email}</a>
              </p>
            )}
            {CONTACT.address && (
              <p className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#f6c66a]" aria-hidden="true" />
                <span>{CONTACT.address}</span>
              </p>
            )}
            {(CONTACT.phone || CONTACT.address) && <p>{CONTACT.hours}</p>}
          </div>

          {socials.length > 0 && (
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#f6c66a] hover:text-[#12343b]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* link columns */}
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className={headingCls}>{col.title}</h3>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* helplines */}
      <div className="border-t border-white/10">
        <ul className="mx-auto flex max-w-[1280px] flex-wrap gap-x-8 gap-y-2 px-6 py-4 text-sm text-white/70 sm:px-10 lg:px-16">
          {HELPLINES.map((h) => (
            <li key={h.label}>
              {h.label}{" "}
              <a href={`tel:${h.number.replace(/\D/g, "")}`} className="font-semibold text-white hover:text-[#f6c66a]">
                {h.number}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* bottom line */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-5 text-xs text-white/60 sm:px-10 lg:px-16">
          <p>&copy; {year} Ratnagiri Tourism. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/disclaimer" className="hover:text-white">Disclaimer</Link>
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/registration" className="hover:text-white">Contribute a place</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}