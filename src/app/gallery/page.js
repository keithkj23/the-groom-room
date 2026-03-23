export const metadata = {
  title: "Gallery | The Groom Room — Fresh Cuts & Shop Vibes",
  description: "See the work at The Groom Room. Fresh cuts, shop vibes, and the team in action.",
};

const galleryItems = [
  { label: "Skin Fade — Marcus", category: "Cuts", color: "#2A4A3A" },
  { label: "Shop Interior", category: "Vibes", color: "#2B2B2B" },
  { label: "Textured Crop — Kai", category: "Cuts", color: "#3A2A4A" },
  { label: "Hot Towel Shave — Dre", category: "Shaves", color: "#4A3A2A" },
  { label: "Mid Fade — Marcus", category: "Cuts", color: "#1E3D2E" },
  { label: "Barber Chairs", category: "Vibes", color: "#333333" },
  { label: "Beard Sculpt — Dre", category: "Beards", color: "#3D2E1E" },
  { label: "Classic Cut — Vic", category: "Cuts", color: "#2A3A4A" },
  { label: "Line Art Design", category: "Cuts", color: "#2E2E3D" },
  { label: "Product Shelf", category: "Vibes", color: "#3A3A3A" },
  { label: "Kid's Fade — Kai", category: "Cuts", color: "#4A2A4A" },
  { label: "The Full Team", category: "Vibes", color: "#1A2A3A" },
];

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--black)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)] block mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>The Work</span>
          <h1 className="text-5xl md:text-6xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            Gallery
          </h1>
          <p className="text-[var(--medium-gray)] mt-4 max-w-xl mx-auto" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Fresh cuts, clean lines, and shop vibes. See what we do every day.
          </p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent mt-16 max-w-md mx-auto" />
      </section>

      {/* Photo Grid */}
      <section className="bg-[var(--dark)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className="aspect-square rounded-lg overflow-hidden relative group cursor-pointer"
                style={{ backgroundColor: item.color }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                  <span className="text-3xl mb-3">✂️</span>
                  <span className="text-sm font-bold text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.label}</span>
                  <span className="text-xs text-white/50 mt-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.category}</span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-[var(--medium-gray)] italic" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Photo placeholders shown above. Real client photos will replace these during the content phase.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm font-bold text-[var(--gold)] uppercase tracking-wider hover:text-[var(--gold-light)] transition-colors"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Follow @thegroomroomchi on Instagram →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
