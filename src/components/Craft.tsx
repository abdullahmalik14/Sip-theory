import { motion } from "framer-motion";

const STEPS = [
  {
    step: "01",
    title: "Steeped slowly",
    text: "Hibiscus, black tea, and whole spices steep in small batches every morning, never from a syrup bottle.",
    accent: "#E0457B",
  },
  {
    step: "02",
    title: "Shaken cold",
    text: "Each cup is shaken hard over fresh ice so the flavors open up and the texture turns light and silky.",
    accent: "#E08A3C",
  },
  {
    step: "03",
    title: "Real ingredients",
    text: "Crushed pistachio, yuzu, citrus, and berries, with oat, almond, coconut, or regular milk to choose from.",
    accent: "#1ABC9C",
  },
  {
    step: "04",
    title: "Finished your way",
    text: "Pick your size, sweetness, and a last touch: an extra shot, cold foam, or boba pearls.",
    accent: "#6C7BE0",
  },
];

const STATS = [
  { value: "5", label: "Signature flavors" },
  { value: "4", label: "Milk choices" },
  { value: "0–100%", label: "Sweetness, your call" },
  { value: "Daily", label: "Fresh batches, 8 to 6" },
];

export function Craft() {
  return (
    <section id="craft" data-testid="craft" className="border-t border-white/10 bg-obsidian px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] font-semibold tracking-[0.32em] text-white/45">FROM LEAF TO GLASS</p>
          <h2 className="mt-2 font-display text-[16vw] font-semibold leading-[0.85] tracking-tight text-white sm:text-7xl lg:text-[7.5rem]">
            HOW IT’S MADE
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
            Four small steps, done the same way every day, so every cup tastes like it was made just for you.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {STEPS.map((item, index) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 56 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/25 hover:bg-white/[0.05]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ background: item.accent }}
              />
              <p className="font-display text-5xl leading-none" style={{ color: item.accent }}>
                {item.step}
              </p>
              <h3 className="mt-6 font-serif text-3xl leading-none text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{item.text}</p>
            </motion.article>
          ))}
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:mt-14 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-obsidian px-5 py-6 text-center sm:py-8">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-serif text-4xl leading-none text-white sm:text-5xl">{stat.value}</dd>
              <p className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-white/50">{stat.label.toUpperCase()}</p>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
