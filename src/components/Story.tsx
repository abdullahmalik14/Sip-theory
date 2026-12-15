const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#menu", label: "Our Drinks" },
  { href: "#about", label: "About" },
  { href: "#story", label: "Our Story" },
];

export function Story() {
  return (
    <>
      <section id="about" className="bg-obsidian px-4 py-24 sm:px-6 lg:px-8 lg:py-40 xl:px-10">
        <div className="mx-auto max-w-[1440px] lg:max-w-[1680px]">
          <p className="text-[11px] font-semibold tracking-[0.32em] text-white/45 lg:text-sm">A NOTE FROM THE BAR</p>
          <blockquote className="mt-6 max-w-4xl font-serif text-4xl font-medium leading-[1.05] text-white sm:text-5xl lg:mt-8 lg:max-w-6xl lg:text-[5.4rem]">
            “A drink is more than a recipe. It’s a place you visit for a few minutes.”
          </blockquote>

          <div id="story" className="mt-16 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-2 lg:mt-24 lg:gap-16 lg:pt-16">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.28em] text-white/45 lg:text-sm">OUR STORY</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 lg:mt-5 lg:max-w-2xl lg:text-xl">
                Sip Theory started as a counter with one kettle and a stubborn idea: iced drinks could be as
                considered as the rooms people drink them in. We build five flavors at a time, change the color
                of the room with each one, and let you decide the rest — size, milk, sweetness, the last small
                luxury.
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.28em] text-white/45 lg:text-sm">THE COUNTER</p>
              <p className="mt-4 text-base leading-relaxed text-white/75 lg:mt-5 lg:max-w-2xl lg:text-xl">
                Open daily, 8 to 6. Pickup at the pass, or delivery within the neighborhood. No account, no
                line that forgets your name — just the cup you built.
              </p>
              <p className="mt-6 font-serif text-2xl text-white lg:mt-8 lg:text-4xl">hello@siptheory.bar</p>
            </div>
          </div>
        </div>
      </section>
      <footer className="border-t border-white/10 bg-obsidian px-4 py-8 sm:px-6 lg:px-8 lg:py-10 xl:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between lg:max-w-[1680px] lg:text-base">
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
    </>
  );
}
