// EDIT: add reels here.
// Instagram: the code after /reel/ in the link. YouTube: the code after /shorts/.
const REELS = [
  { type: "youtube", id: "x-vhoMKuSkg" },
  { type: "youtube", id: "eS5P9knkwP0" },
  { type: "youtube", id: "wXbOFLN7uCI" },
  { type: "instagram", id: "DftR--Sit71" },
  { type: "instagram", id: "DRLwt8kExHp" },
  { type: "instagram", id: "DeCRYtcttcp" },
];

const srcOf = (r) =>
  r.type === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${r.id}`
    : `https://www.instagram.com/reel/${r.id}/embed`;

export default function Reels() {
  return (
    <main className="bg-gradient-to-b from-[#f4f9f8] to-[#e2eeeb] px-5 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1100px]">
        <h1 className="font-display text-4xl font-semibold text-[#12343b]">Reels</h1>
        <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-[#b4472e]" />
        <div className="mt-10 grid justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {REELS.map((r) => (
            <div key={r.id} className="w-full max-w-[340px] overflow-hidden rounded-3xl bg-white ring-1 ring-[#0f5c63]/10 shadow-[0_16px_32px_-12px_rgba(18,52,59,0.22)]">
              <iframe
                src={srcOf(r)}
                title="Ratnagiri reel"
                loading="lazy"
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
                className="h-[600px] w-full border-0"
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
