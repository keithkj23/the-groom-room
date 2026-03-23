"use client";
import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services & Pricing" },
  { href: "/barbers", label: "Our Barbers" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "The Shop" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--black)] border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-2xl font-bold tracking-[0.1em] text-white" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            The Groom <span className="text-[var(--gold)]">Room</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--medium-gray)] font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>Premium Barbershop</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs font-medium text-[var(--medium-gray)] hover:text-[var(--gold)] transition-colors duration-200 tracking-[0.15em] uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-2 px-5 py-2.5 bg-[var(--gold)] text-[var(--black)] text-xs font-bold uppercase tracking-[0.15em] hover:bg-[var(--gold-light)] transition-colors rounded"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2" aria-label="Toggle menu">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
            ) : (
              <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <nav className="md:hidden bg-[var(--dark)] border-t border-[var(--border)] px-6 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-[var(--medium-gray)] hover:text-[var(--gold)] py-2 uppercase tracking-wide"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 px-5 py-3 bg-[var(--gold)] text-[var(--black)] text-sm font-bold uppercase tracking-wider text-center rounded"
          >
            Book Now
          </Link>
        </nav>
      )}
    </header>
  );
}
