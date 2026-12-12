import { useRef, type PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Customizer } from "./Customizer";
import { FlavorSwitcher } from "./FlavorSwitcher";
import { Garnishes } from "./Garnishes";
import {
  addInLabel,
  type AddInId,
  type Flavor,
  type MilkId,
  type SizeId,
  type Sweetness,
} from "../data/flavors";
import { money } from "../lib/money";

const curtain = {
  enter: (direction: number) => ({ x: direction > 0 ? "100%" : "-100%" }),
  center: { x: "0%" },
  exit: (direction: number) => ({ x: direction > 0 ? "-100%" : "100%" }),
};

const wordVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 140 : -140, opacity: 0 }),
  center: { x: 0, opacity: 0.16 },
  exit: (direction: number) => ({ x: direction > 0 ? -160 : 160, opacity: 0 }),
};

const cupVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 240 : -240,
    rotate: direction > 0 ? 14 : -14,
    scale: 0.72,
    opacity: 0,
  }),
  center: { x: 0, rotate: 0, scale: 1, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? -260 : 260,
    rotate: direction > 0 ? -16 : 16,
    scale: 0.68,
    opacity: 0,
  }),
};

const copyVariants = {
  enter: { y: 28, opacity: 0 },
  center: { y: 0, opacity: 1 },
  exit: { y: -18, opacity: 0 },
};

type Props = {
  flavor: Flavor;
  index: number;
  direction: number;
  size: SizeId;
  milk: MilkId;
  sweetness: Sweetness;
  addIns: AddInId[];
  price: number;
  added: boolean;
  onSize: (size: SizeId) => void;
  onMilk: (milk: MilkId) => void;
  onSweetness: (sweetness: Sweetness) => void;
  onToggleAddIn: (id: AddInId) => void;
  onAdd: () => void;
  onSelect: (index: number) => void;
  onStep: (delta: number) => void;
};

export function Hero({
  flavor,
  index,
  direction,
  size,
  milk,
  sweetness,
  addIns,
  price,
  added,
  onSize,
  onMilk,
  onSweetness,
  onToggleAddIn,
  onAdd,
  onSelect,
  onStep,
}: Props) {
  const drag = useRef<{ x: number; y: number } | null>(null);

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("button, a, input, textarea, select, label")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    drag.current = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      onStep(dx < 0 ? 1 : -1);
    }
  }

  const buildLine = [
    size,
    milk,
    `${sweetness}%`,
    ...addIns.map((id) => addInLabel(id)),
  ].join(" · ");

  return (
    <section
      id="top"
      data-testid="hero"
      className="relative min-h-[100svh] overflow-hidden text-white"
      style={{ backgroundColor: flavor.edge, touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div className="absolute inset-0">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={flavor.id}
            className="absolute inset-0"
            style={{ background: flavor.background }}
            custom={direction}
            variants={curtain}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.68, ease: [0.76, 0, 0.18, 1] }}
          />
        </AnimatePresence>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.32)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/35 to-transparent" />

      <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.p
            key={flavor.word}
            custom={direction}
            variants={wordVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.58, ease: [0.76, 0, 0.18, 1] }}
            className="absolute select-none font-display font-semibold uppercase leading-[0.78] tracking-[-0.045em] text-white"
            style={{ fontSize: "clamp(4.6rem, 18vw, 15.5rem)" }}
          >
            {flavor.word}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="relative z-10 mx-auto grid min-h-[100svh] w-full max-w-[1440px] grid-cols-1 items-center gap-6 px-4 pb-8 pt-28 sm:px-6 lg:h-[100svh] lg:grid-cols-[minmax(260px,0.92fr)_minmax(320px,1.12fr)_minmax(280px,0.9fr)] lg:gap-6 lg:px-10 lg:pb-28 lg:pt-24">
        <div className="relative z-20 max-w-md lg:max-w-none">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={flavor.id}
              variants={copyVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[11px] font-semibold tracking-[0.28em] text-white/75">
                {flavor.index}
                <span className="px-2 text-white/40">·</span>
                {flavor.category}
              </p>
              <h1 className="mt-3 font-serif text-[3.15rem] font-medium leading-[0.9] tracking-tight sm:text-6xl lg:text-[4.5rem]">
                {flavor.name}
              </h1>
              <p
                className="mt-3 text-[12px] font-semibold tracking-[0.18em] sm:text-[13px]"
                style={{ color: flavor.soft }}
              >
                {flavor.subtitle}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">{flavor.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {flavor.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 hidden lg:block">
            <PriceBlock price={price} buildLine={buildLine} added={added} onAdd={onAdd} />
          </div>
        </div>

        <div className="relative z-10 mx-auto h-[46vh] min-h-[320px] w-full max-w-[460px] lg:h-[min(68vh,700px)] lg:max-w-none">
          <div className="absolute bottom-[7%] left-1/2 h-8 w-[46%] -translate-x-1/2 rounded-full bg-black/40 blur-2xl" />
          <Garnishes flavorId={flavor.id} direction={direction} />
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={flavor.id}
              className="absolute inset-0 z-10 flex items-center justify-center"
              custom={direction}
              variants={cupVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 240, damping: 26, mass: 0.82 }}
            >
              <img
                src={flavor.image}
                alt={flavor.name}
                draggable={false}
                className="h-[94%] w-auto max-w-full object-contain drop-shadow-[0_30px_35px_rgba(0,0,0,0.38)]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-20">
          <Customizer
            flavor={flavor}
            size={size}
            milk={milk}
            sweetness={sweetness}
            addIns={addIns}
            onSize={onSize}
            onMilk={onMilk}
            onSweetness={onSweetness}
            onToggleAddIn={onToggleAddIn}
          />
          <div className="mt-4 lg:hidden">
            <PriceBlock price={price} buildLine={buildLine} added={added} onAdd={onAdd} />
          </div>
        </div>
      </div>

      <div className="relative z-20 pb-7 lg:absolute lg:inset-x-0 lg:bottom-5 lg:pb-0">
        <FlavorSwitcher index={index} onSelect={onSelect} onStep={onStep} />
      </div>
    </section>
  );
}

function PriceBlock({
  price,
  buildLine,
  added,
  onAdd,
}: {
  price: number;
  buildLine: string;
  added: boolean;
  onAdd: () => void;
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold tracking-[0.24em] text-white/60">YOUR CUP</p>
      <p className="mt-1 font-serif text-5xl leading-none">{money(price)}</p>
      <p className="mt-2 max-w-xs text-[12px] text-white/70">{buildLine}</p>
      <button
        type="button"
        data-testid="add-to-cart"
        onClick={onAdd}
        className="mt-4 rounded-full bg-white px-7 py-3 text-[12px] font-semibold tracking-[0.18em] text-[#16140f] shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition hover:scale-[1.03] active:scale-95"
      >
        {added ? "ADDED" : "ADD TO CART"}
      </button>
    </div>
  );
}
