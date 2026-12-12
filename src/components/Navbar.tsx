import { useEffect, useRef, useState } from "react";
import { useCart } from "../context/CartContext";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#menu", label: "Our Drinks" },
  { href: "#about", label: "About" },
  { href: "#story", label: "Our Story" },
];

function LeafMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
      <path
        d="M16 28c0 0-10-7-9-15 1-6 9-9 9-9s8 3 9 9c1 8-9 15-9 15z"
        fill="currentColor"
      />
      <path d="M16 26V8" stroke="#0E0E10" strokeWidth="1.2" />
    </svg>
  );
}

export function Navbar() {
  const { count, setCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [pulse, setPulse] = useState(false);
  const previous = useRef(count);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (count > previous.current) {
      setPulse(true);
      const timer = window.setTimeout(() => setPulse(false), 480);
      previous.current = count;
      return () => window.clearTimeout(timer);
    }
    previous.current = count;
  }, [count]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-black/40 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 lg:px-8 lg:py-4">
        <a href="#top" className="flex items-center gap-2 text-white">
          <LeafMark />
          <span className="font-display text-[1.35rem] font-semibold leading-none tracking-[0.16em]">
            SIP THEORY
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium tracking-wide text-white/80 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          data-testid="cart-button"
          onClick={() => setCartOpen(true)}
          className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/35 bg-white/10 px-3.5 py-2 text-[11px] font-semibold tracking-[0.18em] text-white backdrop-blur-md transition hover:bg-white/20"
        >
          CART
          <span
            className={`grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-[11px] font-bold tracking-normal text-[#14120f] ${
              pulse ? "animate-[badge_0.45s_ease]" : ""
            }`}
          >
            {count}
          </span>
        </button>
      </div>

      <nav
        className="flex items-center justify-center gap-5 px-4 pb-3 text-[12px] font-medium text-white/80 lg:hidden"
        aria-label="Primary"
      >
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className="whitespace-nowrap">
            {link.label}
          </a>
        ))}
      </nav>

      <style>{`
        @keyframes badge {
          0% { transform: scale(1); }
          45% { transform: scale(1.35); }
          100% { transform: scale(1); }
        }
      `}</style>
    </header>
  );
}
