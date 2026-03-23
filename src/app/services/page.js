import Link from "next/link";

export const metadata = {
  title: "Services & Pricing | The Groom Room — Chicago Barbershop",
  description: "Full service and pricing menu at The Groom Room. Haircuts, fades, beard trims, hot towel shaves, and kids cuts. Book online.",
};

const categories = [
  {
    title: "Haircuts",
    items: [
      { name: "Classic Cut", desc: "Precision scissor or clipper cut, washed, styled, and finished.", price: "$35" },
      { name: "Fade / Taper", desc: "Skin fades, mid fades, low fades, and tapers — dialed in to your exact specs.", price: "$40" },
      { name: "Buzz Cut", desc: "All-over clipper cut at one length. Quick, clean, and sharp.", price: "$25" },
      { name: "Scissor Cut", desc: "Full scissor cut for longer styles. Includes wash and style.", price: "$45" },
      { name: "Design / Line Art", desc: "Custom designs and line work carved into your cut. Show us a reference or trust the barber.", price: "$50+" },
    ],
  },
  {
    title: "Beard & Shave",
    items: [
      { name: "Beard Trim", desc: "Shape, line up, and detail your beard to perfection.", price: "$20" },
      { name: "Beard Sculpt", desc: "Full beard shaping with razor line up and hot towel finish.", price: "$30" },
      { name: "Hot Towel Shave", desc: "Traditional straight razor shave with hot towels, pre-shave oil, and aftershave balm.", price: "$35" },
      { name: "Head Shave", desc: "Full head shave with hot towels and straight razor. Smooth and clean.", price: "$40" },
    ],
  },
  {
    title: "Combos",
    items: [
      { name: "Cut + Beard Trim", desc: "Haircut plus a beard trim and line up. Our most popular combo.", price: "$50" },
      { name: "The Works", desc: "Haircut + beard trim + hot towel shave. The full premium experience.", price: "$65" },
      { name: "Fresh Start", desc: "Cut + beard sculpt + scalp treatment + style. Walk out reborn.", price: "$80" },
    ],
  },
  {
    title: "Add-Ons",
    items: [
      { name: "Eyebrow Cleanup", desc: "Quick cleanup with wax or razor.", price: "$10" },
      { name: "Scalp Treatment", desc: "Exfoliating scalp massage with tea tree oil.", price: "$15" },
      { name: "Black Mask", desc: "Charcoal peel-off mask for a deep clean after your cut.", price: "$10" },
      { name: "Hair Wash & Style", desc: "Shampoo, condition, and styled finish. No cut.", price: "$15" },
    ],
  },
  {
    title: "Kids (12 & Under)",
    items: [
      { name: "Kid's Cut", desc: "Haircut for kids 12 and under. Patient barbers, fun experience.", price: "$25" },
      { name: "Kid's Fade", desc: "Fade or taper for the younger crew.", price: "$30" },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--black)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)] block mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>The Menu</span>
          <h1 className="text-5xl md:text-6xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            Services & Pricing
          </h1>
          <p className="text-[var(--medium-gray)] mt-4 max-w-xl mx-auto" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Transparent pricing, no surprises. Every service includes a consultation so we get it right.
          </p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent mt-16 max-w-md mx-auto" />
      </section>

      {/* Price List */}
      {categories.map((cat, idx) => (
        <section key={cat.title} className={idx % 2 === 0 ? "bg-[var(--dark)]" : "bg-[var(--black)]"}>
          <div className="max-w-3xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-white mb-10 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
              {cat.title}
            </h2>

            <div className="flex flex-col gap-6">
              {cat.items.map((item) => (
                <div key={item.name} className="flex justify-between items-start gap-4 pb-5 border-b border-[var(--border)] last:border-b-0 last:pb-0">
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.name}</h3>
                    <p className="text-xs text-[var(--medium-gray)] mt-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.desc}</p>
                  </div>
                  <span className="text-[var(--gold)] font-bold whitespace-nowrap" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-[var(--dark)] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            Ready to Book?
          </h2>
          <p className="text-[var(--medium-gray)] mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>Walk-ins welcome. Appointments recommended to skip the wait.</p>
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
