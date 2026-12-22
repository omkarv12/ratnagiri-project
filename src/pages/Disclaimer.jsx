import { Link } from "react-router-dom";

// EDIT: add your contact email. Until then, the page does not show one.
const CONTACT_EMAIL = "";
const UPDATED = "22 December 2026";

const SECTIONS = [
  [
    "General information",
    "This website shares information about tourism in Ratnagiri district for general guidance. We try to keep it accurate and current, but we do not guarantee that it is complete, correct or up to date.",
  ],
  [
    "Check before you travel",
    "Timings, prices, transport services, road conditions, weather and event dates can change without notice. Please confirm important details with the provider or local authority before you travel.",
  ],
  [
    "Listings and community content",
    "Events, homestays, guides and other listings may be submitted by third parties. A listing is not an endorsement or guarantee. Any booking or payment is between you and the provider.",
  ],
  [
    "Safety",
    "Beaches, forts, waterfalls and trails can be risky, especially during the monsoon. Follow local warnings and official advice. You visit at your own risk. In an emergency, call 112.",
  ],
  [
    "External links and embeds",
    "We link to and embed content from other services, such as maps and social media. We do not control them and are not responsible for their content or practices.",
  ],
  [
    "Liability",
    "To the extent permitted by law, we are not liable for loss, injury or inconvenience arising from the use of this website or reliance on its information.",
  ],
];

export default function Disclaimer() {
  return (
    <main className="bg-gradient-to-b from-[#f4f9f8] to-[#e2eeeb] px-5 py-16 sm:px-10 lg:py-24">
      <article className="mx-auto max-w-3xl rounded-3xl bg-white p-6 ring-1 ring-[#0f5c63]/10 shadow-[0_16px_32px_-12px_rgba(18,52,59,0.22)] sm:p-10">
        <h1 className="font-display text-4xl font-semibold text-[#12343b]">Disclaimer</h1>
        <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-[#b4472e]" />
        <p className="mt-4 text-sm text-slate-500">Last updated: {UPDATED}</p>

        {SECTIONS.map(([heading, text]) => (
          <section key={heading} className="mt-8">
            <h2 className="font-display text-xl font-semibold text-[#12343b]">{heading}</h2>
            <p className="mt-2 leading-relaxed text-slate-700">{text}</p>
          </section>
        ))}

        {CONTACT_EMAIL && (
          <p className="mt-8 text-slate-700">
            Contact us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#b4472e] underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        )}

        <p className="mt-10 border-t border-slate-200 pt-5 text-sm">
          <Link to="/privacy-policy" className="font-semibold text-[#0f5c63] hover:underline">Read our Privacy Policy</Link>
        </p>
      </article>
    </main>
  );
}
