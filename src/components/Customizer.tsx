import type { ReactNode } from "react";
import {
  ADD_INS,
  MILKS,
  SIZES,
  SWEETNESS_LEVELS,
  type AddInId,
  type Flavor,
  type MilkId,
  type SizeId,
  type Sweetness,
} from "../data/flavors";
import { money } from "../lib/money";

type Props = {
  flavor: Flavor;
  size: SizeId;
  milk: MilkId;
  sweetness: Sweetness;
  addIns: AddInId[];
  onSize: (size: SizeId) => void;
  onMilk: (milk: MilkId) => void;
  onSweetness: (sweetness: Sweetness) => void;
  onToggleAddIn: (id: AddInId) => void;
};

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold tracking-wide transition ${
        active
          ? "border-white bg-white text-[#16140f]"
          : "border-white/30 bg-white/5 text-white/90 hover:bg-white/15"
      }`}
    >
      {children}
    </button>
  );
}

export function Customizer({
  flavor,
  size,
  milk,
  sweetness,
  addIns,
  onSize,
  onMilk,
  onSweetness,
  onToggleAddIn,
}: Props) {
  return (
    <aside
      data-testid="customizer"
      className="rounded-2xl border border-white/15 bg-black/20 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-md sm:p-5"
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[11px] font-semibold tracking-[0.28em] text-white/80">MAKE IT YOURS</p>
        <p className="truncate text-[11px] tracking-wide text-white/55">{flavor.name}</p>
      </div>

      <div className="mt-4 space-y-4">
        <fieldset>
          <legend className="mb-2 text-[10px] font-semibold tracking-[0.22em] text-white/55">SIZE</legend>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((option) => (
              <Pill key={option.id} active={size === option.id} onClick={() => onSize(option.id)}>
                {option.label}
                <span className="ml-1 font-medium opacity-70">
                  {option.price === 0 ? option.detail : `+${money(option.price)}`}
                </span>
              </Pill>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-[10px] font-semibold tracking-[0.22em] text-white/55">MILK</legend>
          <div className="flex flex-wrap gap-2">
            {MILKS.map((option) => (
              <Pill key={option} active={milk === option} onClick={() => onMilk(option)}>
                {option}
              </Pill>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-[10px] font-semibold tracking-[0.22em] text-white/55">SWEETNESS</legend>
          <div className="flex flex-wrap gap-2">
            {SWEETNESS_LEVELS.map((option) => (
              <Pill key={option} active={sweetness === option} onClick={() => onSweetness(option)}>
                {option}%
              </Pill>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-[10px] font-semibold tracking-[0.22em] text-white/55">ADD-INS</legend>
          <div className="flex flex-wrap gap-2">
            {ADD_INS.map((option) => {
              const active = addIns.includes(option.id);
              return (
                <Pill key={option.id} active={active} onClick={() => onToggleAddIn(option.id)}>
                  {option.label}
                  <span className="ml-1 font-medium opacity-70">+{money(option.price)}</span>
                </Pill>
              );
            })}
          </div>
        </fieldset>
      </div>
    </aside>
  );
}
