import Link from "next/link";

export const metadata = {
  title: "Our Barbers | The Groom Room — Meet the Team",
  description: "Meet the expert barbers at The Groom Room. Each brings a unique specialty and years of experience to every cut.",
};

const barbers = [
  {
    name: "Marcus Cole",
    title: "Head Barber / Owner",
    specialty: "Fades & Skin Tapers",
    bio: "Marcus opened The Groom Room in 2020 after 10 years cutting in shops across Chicago's South and West sides. Known for his razor-sharp fades and meticulous attention to detail, he built the shop around a simple idea: a premium experience at a fair price. When he is not behind the chair, Marcus mentors young barbers through the Chicago Barber Academy.",
    years: "14 years cutting",
    initials: "MC",
    color: "#2A4A3A",
  },
  {
    name: "Kai Thompson",
    title: "Senior Barber",
    specialty: "Textured Cuts & Kids",
    bio: "Kai is the shop's most versatile barber. Equally comfortable with a razor fade, a scissor-over-comb classic, or a toddler who will not sit still. His calm demeanor and creative eye make him a favorite among clients who want something a little different. Kai trained at the Pivot Point Academy and has been with The Groom Room since day one.",
    years: "8 years cutting",
    initials: "KT",
    color: "#3A2A4A",
  },
  {
    name: "Dre Washington",
    title: "Barber & Beard Specialist",
    specialty: "Beard Design & Hot Towel Shaves",
    bio: "If it involves a straight razor, Dre is your guy. He is the shop's go-to for beard sculpting, hot towel shaves, and clean line work. Dre came to barbering after a stint in the military, where precision was non-negotiable. That discipline shows in every detail of his work. His hot towel shave is a 30-minute experience you will not forget.",
    years: "6 years cutting",
    initials: "DW",
    color: "#4A3A2A",
  },
  {
    name: "Vic Reyes",
    title: "Barber & Stylist",
    specialty: "Classic Cuts & Modern Styling",
    bio: "Vic brings a stylist's eye to the barber chair. Trained in both barbering and cosmetology, he specializes in classic cuts with modern finishes — the kind of cut that looks good growing out, not just the day you get it. Vic is also the shop's Instagram content creator, capturing the fresh cuts that keep the booking page full.",
    years: "7 years cutting",
    initials: "VR",
    color: "#2A3A4A",
  },
];

export default function BarbersPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--black)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)] block mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>The Crew</span>
          <h1 className="text-5xl md:text-6xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            Our Barbers
          </h1>
          <p className="text-[var(--medium-gray)] mt-4 max-w-xl mx-auto" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Four barbers, four distinct styles. Find your fit and book directly with your preferred barber.
          </p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent mt-16 max-w-md mx-auto" />
      </section>

      {/* Barber Profiles */}
      <section className="bg-[var(--dark)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="flex flex-col gap-16">
            {barbers.map((barber, idx) => (
              <div
                key={barber.name}
                className={`flex flex-col md:flex-row gap-10 items-start ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                {/* Avatar placeholder */}
                <div className="shrink-0">
                  <div
                    className="w-48 h-56 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: barber.color }}
                  >
                    <span className="text-5xl font-bold text-white/60" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      {barber.initials}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
                    {barber.name}
                  </h3>
                  <div className="text-[var(--gold)] font-semibold text-sm mt-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {barber.title} — {barber.specialty}
                  </div>

                  <p className="text-[var(--medium-gray)] leading-relaxed mt-4 text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {barber.bio}
                  </p>

                  <div className="mt-6 flex items-center gap-4">
                    <span className="text-xs text-[var(--medium-gray)] border border-[var(--border)] px-3 py-1 rounded" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      {barber.years}
                    </span>
                    <Link
                      href="/contact"
                      className="text-xs font-bold text-[var(--gold)] uppercase tracking-wider hover:text-[var(--gold-light)] transition-colors"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Book with {barber.name.split(" ")[0]} →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--black)] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            Found Your Barber?
          </h2>
          <p className="text-[var(--medium-gray)] mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>Book online and select your preferred barber. Walk-ins are always welcome too.</p>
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
