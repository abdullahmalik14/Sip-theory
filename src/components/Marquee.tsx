import { FLAVORS } from "../data/flavors";

function Track({ reverse }: { reverse?: boolean }) {
  const sequence = [...FLAVORS, ...FLAVORS];
  const loop = [...sequence, ...sequence];
  return (
    <div className="overflow-hidden">
      <div className={`flex w-max items-center gap-8 pr-8 ${reverse ? "animate-marquee-right" : "animate-marquee-left"}`}>
        {loop.map((flavor, index) => (
          <span
            key={`${flavor.id}-${index}`}
            className="font-display text-[18vw] font-semibold uppercase leading-none tracking-tight md:text-[7.5rem] lg:text-[9.5rem]"
            style={{
              color: "transparent",
              WebkitTextStroke: `2px ${flavor.accent}`,
            }}
          >
            {flavor.word}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-hidden="true" className="border-y border-white/10 bg-obsidian py-6 sm:py-8 lg:py-12">
      <Track />
      <div className="mt-2 sm:mt-3">
        <Track reverse />
      </div>
    </section>
  );
}
