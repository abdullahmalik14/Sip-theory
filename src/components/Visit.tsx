import { motion } from "framer-motion";

const HOURS = [
  { days: "Monday – Friday", time: "8:00 – 18:00" },
  { days: "Saturday", time: "9:00 – 19:00" },
  { days: "Sunday", time: "9:00 – 17:00" },
];

const REVIEWS = [
  {
    quote: "The Pistachio Jade is unreal. Nutty, not too sweet, and the color alone makes my morning.",
    name: "Ayesha K.",
    drink: "Pistachio Jade",
    accent: "#1ABC9C",
  },
  {
    quote: "I love that I can pick my milk and sweetness right on the site. My Hibiscus Fizz arrives exactly how I like it.",
    name: "Daniel R.",
    drink: "Hibiscus Ruby Fizz",
    accent: "#E0457B",
  },
  {
    quote: "Cozy little counter, friendly people, and the Yuzu Citrus Gold is the most refreshing thing on the block.",
    name: "Sara M.",
    drink: "Yuzu Citrus Gold",
    accent: "#E8A93C",
  },
];

export function Visit() {
  return (
    <section id="visit" data-testid="visit" className="border-t border-white/10 bg-obsidian px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-semibold tracking-[0.32em] text-white/45">HOURS & LOCATION</p>
            <h2 className="mt-2 font-display text-[16vw] font-semibold leading-[0.85] tracking-tight text-white sm:text-7xl lg:text-[7.5rem]">
              VISIT US
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
              Find the counter on the corner, grab a seat by the window, or order ahead for pickup at the pass.
            </p>
            <p className="mt-6 font-serif text-3xl leading-tight text-white">
              24 Lantern Street
              <br />
              Garden Quarter
            </p>
            <a
              href="#menu"
              className="mt-7 inline-flex rounded-full bg-white px-6 py-3 text-[12px] font-semibold tracking-[0.16em] text-[#16140f] transition hover:scale-[1.03]"
            >
              ORDER FOR PICKUP
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 56 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="self-end rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] text-white/45">OPENING HOURS</p>
            <ul className="mt-4 divide-y divide-white/10">
              {HOURS.map((row) => (
                <li key={row.days} className="flex items-center justify-between gap-4 py-4">
                  <span className="font-serif text-2xl text-white sm:text-3xl">{row.days}</span>
                  <span className="shrink-0 text-sm tracking-wide text-white/70 sm:text-base">{row.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.24em] text-white/45">PICKUP</p>
                <p className="mt-1 text-sm text-white/75">Ready in 12–18 min at the pass.</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.24em] text-white/45">DELIVERY</p>
                <p className="mt-1 text-sm text-white/75">Within the neighborhood, 28–40 min.</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-12 lg:mt-24 lg:pt-16">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] font-semibold tracking-[0.32em] text-white/45"
          >
            WHAT REGULARS SAY
          </motion.p>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {REVIEWS.map((review, index) => (
              <motion.figure
                key={review.name}
                initial={{ opacity: 0, y: 56 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="flex gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true" fill={review.accent}>
                      <path d="M10 1.6l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-serif text-2xl leading-snug text-white">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm text-white/60">
                  <span className="font-semibold text-white">{review.name}</span> · {review.drink}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
