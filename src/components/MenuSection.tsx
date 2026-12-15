import { motion } from "framer-motion";
import { FLAVORS, type Flavor } from "../data/flavors";
import { money } from "../lib/money";

type Props = {
  onCustomize: (index: number) => void;
  onAdd: (flavor: Flavor) => void;
};

export function MenuSection({ onCustomize, onAdd }: Props) {
  return (
    <section id="menu" data-testid="menu" className="bg-obsidian px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] font-semibold tracking-[0.32em] text-white/45">FIVE FLAVORS</p>
        <h2 className="mt-2 max-w-full overflow-hidden font-display text-[18vw] font-semibold leading-[0.8] tracking-tight text-white sm:text-8xl lg:text-[9.2rem]">
          THE MENU
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-4 lg:grid-cols-5 lg:gap-4">
          {FLAVORS.map((flavor, index) => (
            <motion.article
              key={flavor.id}
              initial={{ opacity: 0, y: 56 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col rounded-3xl p-4 text-white shadow-[0_18px_40px_rgba(0,0,0,0.25)] sm:p-5"
              style={{
                background: `linear-gradient(180deg, ${flavor.glow} 0%, ${flavor.accent} 38%, ${flavor.deep} 100%)`,
              }}
            >
              <div className="relative h-56 overflow-hidden sm:h-60">
                <img
                  src={flavor.image}
                  alt=""
                  className="absolute left-1/2 top-1/2 h-[92%] w-auto max-w-[92%] -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.35)]"
                />
              </div>
              <p className="mt-2 text-[10px] font-semibold tracking-[0.22em] text-white/75">
                {flavor.index} · {flavor.category}
              </p>
              <h3 className="mt-1 font-serif text-[2rem] leading-none">{flavor.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/85">{flavor.blurb}</p>
              <p className="mt-4 font-serif text-3xl leading-none">{money(flavor.basePrice)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onAdd(flavor)}
                  className="rounded-full bg-white px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#16140f] transition hover:scale-[1.03]"
                >
                  ADD TO CART
                </button>
                <button
                  type="button"
                  onClick={() => onCustomize(index)}
                  className="rounded-full border border-white/50 px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-white transition hover:bg-white/15"
                >
                  CUSTOMIZE
                </button>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-5 text-xs tracking-wide text-white/40">
          Cards add a 16 oz oat cup at 50% sweetness. The hero builds the cup your way.
        </p>
      </div>
    </section>
  );
}
