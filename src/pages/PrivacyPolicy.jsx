import { Link } from "react-router-dom";

// EDIT: add your contact email. Until then, the page does not show one.
const CONTACT_EMAIL = "";
const UPDATED = "22 December 2026";

const SECTIONS = [
  [
    "Information you give us",
    "When you submit an event, place or other contribution, we collect what you enter. This can include the organiser name, phone number, email address, venue address, links, description and photos.",
  ],
  [
    "How we use it",
    "We use it to review your submission, publish approved listings, contact you about them and keep the website secure.",
  ],
  [
    "What becomes public",
    "Approved listings are visible to everyone, including any contact number, email address, venue address and photo you provided. Please do not submit details you do not want published.",
  ],
  [
    "Service providers",
    "The website relies on other services, including Vercel for hosting and Cloudinary for photo uploads. Embedded content from OpenStreetMap and Instagram may collect technical data, such as your IP address, or use cookies under their own policies.",
  ],
  [
    "Sharing",
    "We do not sell your personal information. We may disclose it when the law requires it.",
  ],
  [
    "Retention and security",
    "We keep information for as long as needed for the purposes above and take reasonable steps to protect it. No online service can be completely secure.",
  ],
  [
    "Your choices",
    "You can ask us to access, correct or delete your information, or to remove a listing, using the contact details published on this website.",
  ],
  [
    "Changes",
    "We may update this policy. The date at the top shows the latest version.",
  ],
];

export default function PrivacyPolicy() {
  return (
    <main className="bg-gradient-to-b from-[#f4f9f8] to-[#e2eeeb] px-5 py-16 sm:px-10 lg:py-24">
      <article className="mx-auto max-w-3xl rounded-3xl bg-white p-6 ring-1 ring-[#0f5c63]/10 shadow-[0_16px_32px_-12px_rgba(18,52,59,0.22)] sm:p-10">
        <h1 className="font-display text-4xl font-semibold text-[#12343b]">Privacy Policy</h1>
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
          <Link to="/disclaimer" className="font-semibold text-[#0f5c63] hover:underline">Read our Disclaimer</Link>
        </p>
      </article>
    </main>
  );
}
