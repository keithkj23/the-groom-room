import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--black)] text-[var(--medium-gray)] border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <span className="text-2xl font-bold tracking-[0.1em] text-white" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                The Groom <span className="text-[var(--gold)]">Room</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Premium barbershop in Chicago&apos;s Wicker Park neighborhood. Sharp cuts, clean vibes, good people.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>Services</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/services" className="hover:text-[var(--gold)] transition-colors">Haircuts</Link>
              <Link href="/services" className="hover:text-[var(--gold)] transition-colors">Beard & Shave</Link>
              <Link href="/services" className="hover:text-[var(--gold)] transition-colors">Combos</Link>
              <Link href="/services" className="hover:text-[var(--gold)] transition-colors">Kids</Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/barbers" className="hover:text-[var(--gold)] transition-colors">Our Barbers</Link>
              <Link href="/gallery" className="hover:text-[var(--gold)] transition-colors">Gallery</Link>
              <Link href="/about" className="hover:text-[var(--gold)] transition-colors">The Shop</Link>
              <Link href="/contact" className="hover:text-[var(--gold)] transition-colors">Book Now</Link>
              <Link href="/privacy-policy" className="hover:text-[var(--gold)] transition-colors">Privacy Policy</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>Contact</h4>
            <div className="flex flex-col gap-2 text-sm">
              <p>1847 N Milwaukee Ave</p>
              <p>Chicago, IL 60647</p>
              <a href="tel:+17735550321" className="text-[var(--gold)] hover:text-[var(--gold-light)] font-semibold transition-colors">
                (773) 555-0321
              </a>
              <a href="mailto:info@thegroomroom.com" className="hover:text-[var(--gold)] transition-colors">
                info@thegroomroom.com
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[var(--gold)] hover:text-[var(--gold-light)] font-semibold transition-colors mt-2">
                @thegroomroomchi
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--medium-gray)]/60">
          <p>&copy; {new Date().getFullYear()} The Groom Room. All rights reserved.</p>
          <p>This is a demo website. Not a real barbershop.</p>
        </div>
      </div>
    </footer>
  );
}
