const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#menu", label: "Our Drinks" },
  { href: "#about", label: "About" },
  { href: "#story", label: "Our Story" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display tracking-[0.16em] text-white">SIP THEORY</p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className="hover:text-white">
            {link.label}
          </a>
        ))}
        </nav>
        <p>© {new Date().getFullYear()} Sip Theory</p>
      </div>
    </footer>
  );
}
