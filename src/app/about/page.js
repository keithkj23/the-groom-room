import Link from "next/link";

export const metadata = {
  title: "The Shop | The Groom Room — Our Story",
  description: "The story behind The Groom Room. A premium barbershop built on precision, community, and good vibes in Chicago's Wicker Park.",
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--black)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)] block mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>Our Story</span>
          <h1 className="text-5xl md:text-6xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            The Shop
          </h1>
          <p className="text-[var(--medium-gray)] mt-4 max-w-xl mx-auto" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            More than a barbershop. A place to look good, feel good, and be yourself.
          </p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent mt-16 max-w-md mx-auto" />
      </section>

      {/* Story */}
      <section className="bg-[var(--dark)]">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
                Built Different
              </h2>
              <p className="text-[var(--medium-gray)] leading-relaxed mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                Marcus Cole spent a decade cutting in shops across Chicago before he realized what was missing: a place that combined premium quality with a relaxed, welcoming atmosphere. No pretension, no rush, no cutting corners — just great barbers doing great work.
              </p>
              <p className="text-[var(--medium-gray)] leading-relaxed mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                The Groom Room opened on Milwaukee Ave in Wicker Park in 2020. Four chairs, a curated playlist, complimentary drinks, and a commitment to making every client walk out feeling like the best version of themselves.
              </p>
              <p className="text-[var(--medium-gray)] leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                Five years later, the mission has not changed. The shop has grown, the team has expanded, but the standard is the same: precision, personality, and respect for the craft.
              </p>
            </div>
            <div className="bg-[var(--black)] rounded-lg p-10 text-center border border-[var(--border)]">
              <div className="text-6xl mb-6">💈</div>
              <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
                Est. 2020
              </h3>
              <p className="text-[var(--medium-gray)] text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                Wicker Park, Chicago
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-[var(--black)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)] block mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>The Experience</span>
            <h2 className="text-4xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
              What Makes Us Different
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "✂️", title: "Precision First", desc: "Every cut starts with a consultation. We listen to what you want, give honest advice, and deliver a result you will be proud to show off." },
              { icon: "🎵", title: "Vibes On Point", desc: "Curated playlists, cold drinks on the house, and a relaxed atmosphere. Getting a cut should feel good from the moment you walk in." },
              { icon: "🤝", title: "Community Roots", desc: "We support local artists, host pop-ups, and give back to the neighborhood. The Groom Room is part of the Wicker Park fabric." },
            ].map((v) => (
              <div key={v.title} className="bg-[var(--dark)] rounded-lg p-8 border border-[var(--border)] text-center">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
                  {v.title}
                </h3>
                <p className="text-sm text-[var(--medium-gray)] leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="bg-[var(--dark)]">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)] block mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>In the Shop</span>
          <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            Premium Products
          </h2>
          <p className="text-[var(--medium-gray)] leading-relaxed max-w-2xl mx-auto mb-6" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            We carry a curated selection of men&apos;s grooming products — pomades, clays, beard oils, and skin care — from brands we actually use and trust. Ask your barber for a recommendation tailored to your hair type and style.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--black)] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            Come Check Us Out
          </h2>
          <p className="text-[var(--medium-gray)] mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>Walk-ins welcome. Appointments recommended.</p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-[var(--gold)] text-[var(--black)] font-bold uppercase tracking-wider text-sm hover:bg-[var(--gold-light)] transition-colors rounded"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Book Now
          </Link>
        </div>
      </section>
    </>
  );
}
