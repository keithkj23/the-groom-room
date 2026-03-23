import Link from "next/link";

export const metadata = {
  title: "The Groom Room | Premium Barbershop in Chicago",
  description: "Chicago's premier barbershop. Expert fades, classic cuts, and hot towel shaves. Book your appointment online. Walk-ins welcome.",
};

const stats = [
  { value: "5+", label: "Years in Wicker Park" },
  { value: "10K+", label: "Cuts & Counting" },
  { value: "4.9★", label: "Average Rating" },
  { value: "4", label: "Expert Barbers" },
];

const featuredServices = [
  { name: "Classic Cut", price: "$35", desc: "Precision scissor or clipper cut, styled and finished." },
  { name: "Fade / Taper", price: "$40", desc: "Skin fades, mid fades, tapers — dialed in to perfection." },
  { name: "The Works", price: "$65", desc: "Cut + beard trim + hot towel shave. The full experience." },
];

const reviews = [
  {
    quote: "Best barbershop in Chicago, no debate. Marcus has been cutting my hair for three years and every single fade is flawless. The shop has great energy too.",
    name: "DeAndre J.",
    stars: 5,
  },
  {
    quote: "I finally found a barber who actually listens. The vibe here is chill, the cuts are clean, and they run on time. What more could you ask for?",
    name: "Ryan M.",
    stars: 5,
  },
  {
    quote: "Took my son here for his first real haircut and they made it such a great experience. Kai was patient, funny, and the cut looked amazing. We will be back every month.",
    name: "Tanya W.",
    stars: 5,
  },
];

export default function HomePage() {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative bg-[var(--black)] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='1.5'/%3E%3C/g%3E%3C/svg%3E\")" }} />

        <div className="relative max-w-6xl mx-auto px-6 py-32 md:py-44">
          <div className="max-w-2xl">
            <div className="animate-fade-up">
              <span className="inline-block px-4 py-1.5 bg-[var(--gold)]/10 border border-[var(--gold)]/30 text-[var(--gold)] text-xs font-bold uppercase tracking-[0.2em] rounded-full mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                Wicker Park &bull; Chicago
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.05] mb-6 animate-fade-up-delay-1" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
              Sharp Cuts.{" "}
              <span className="text-[var(--gold)]">Clean Vibes.</span>
            </h1>

            <p className="text-lg md:text-xl text-[var(--medium-gray)] leading-relaxed mb-10 max-w-lg animate-fade-up-delay-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              A premium grooming experience in the heart of Wicker Park. Expert barbers, relaxed atmosphere, and a cut you will be proud of.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up-delay-3">
              <Link
                href="/contact"
                className="px-8 py-4 bg-[var(--gold)] text-[var(--black)] font-bold uppercase tracking-wider text-sm hover:bg-[var(--gold-light)] transition-colors rounded text-center"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Book Your Cut
              </Link>
              <a
                href="tel:+17735550321"
                className="px-8 py-4 border-2 border-[var(--border)] text-white font-bold uppercase tracking-wider text-sm hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors rounded text-center"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Call (773) 555-0321
              </a>
            </div>
          </div>
        </div>

        <div className="h-1 bg-gradient-to-r from-[var(--gold)] via-[var(--gold-light)] to-transparent" />
      </section>

      {/* ═══ TRUST STATS ═══ */}
      <section className="bg-[var(--dark)] border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}>
                  {s.value}
                </div>
                <div className="text-xs text-[var(--medium-gray)] mt-1 font-medium uppercase tracking-wider" style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURED SERVICES ═══ */}
      <section className="bg-[var(--black)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)] block mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>What We Do</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
              Popular Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <div
                key={service.name}
                className="bg-[var(--dark)] rounded-lg p-8 border border-[var(--border)] hover:border-[var(--gold)]/40 transition-all duration-300 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-[var(--gold)] transition-colors" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
                    {service.name}
                  </h3>
                  <span className="text-[var(--gold)] font-bold text-lg" style={{ fontFamily: "'DM Sans', sans-serif" }}>{service.price}</span>
                </div>
                <p className="text-[var(--medium-gray)] leading-relaxed text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block text-sm font-bold text-[var(--gold)] uppercase tracking-wider hover:text-[var(--gold-light)] transition-colors"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              View Full Price List →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ MEET THE BARBERS PREVIEW ═══ */}
      <section className="bg-[var(--dark)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)] block mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>The Team</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
              Meet Your Barbers
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Marcus", specialty: "Fades & Skin Tapers", color: "#2A4A3A" },
              { name: "Kai", specialty: "Textured Cuts & Kids", color: "#3A2A4A" },
              { name: "Dre", specialty: "Beard Design & Shaves", color: "#4A3A2A" },
              { name: "Vic", specialty: "Classic Cuts & Styling", color: "#2A3A4A" },
            ].map((barber) => (
              <div key={barber.name} className="text-center group">
                <div
                  className="w-full aspect-square rounded-lg flex items-center justify-center mb-4 group-hover:ring-2 group-hover:ring-[var(--gold)] transition-all duration-300"
                  style={{ backgroundColor: barber.color }}
                >
                  <span className="text-4xl font-bold text-white/60" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                    {barber.name[0]}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
                  {barber.name}
                </h3>
                <p className="text-xs text-[var(--medium-gray)] mt-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>{barber.specialty}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/barbers"
              className="inline-block text-sm font-bold text-[var(--gold)] uppercase tracking-wider hover:text-[var(--gold-light)] transition-colors"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Full Barber Profiles →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ REVIEWS ═══ */}
      <section className="bg-[var(--black)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)] block mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>The Word on the Street</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
              Client Reviews
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((r, i) => (
              <div key={i} className="bg-[var(--dark)] rounded-lg p-8 border border-[var(--border)] flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <span key={j} className="text-[var(--gold)] text-lg">★</span>
                  ))}
                </div>
                <blockquote className="text-[var(--off-white)] leading-relaxed flex-1 italic text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <div className="mt-6 pt-5 border-t border-[var(--border)]">
                  <div className="font-bold text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>{r.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className="bg-[var(--dark)] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--gold)]/5 to-transparent" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            Ready for a Fresh Cut?
          </h2>
          <p className="text-[var(--medium-gray)] text-lg mb-8 max-w-xl mx-auto" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Book online or walk in. Either way, you are leaving looking sharp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-[var(--gold)] text-[var(--black)] font-bold uppercase tracking-wider text-sm hover:bg-[var(--gold-light)] transition-colors rounded"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Book Now
            </Link>
            <a
              href="tel:+17735550321"
              className="px-8 py-4 border-2 border-[var(--border)] text-white font-bold uppercase tracking-wider text-sm hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors rounded"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              (773) 555-0321
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
