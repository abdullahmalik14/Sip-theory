import { FLAVORS } from "../data/flavors";

type Props = {
  index: number;
  onSelect: (index: number) => void;
  onStep: (delta: number) => void;
};

export function FlavorSwitcher({ index, onSelect, onStep }: Props) {
  const flavor = FLAVORS[index];
  return (
    <div data-testid="flavor-switcher" className="flex flex-col items-center gap-3">
      <p className="text-[10px] font-semibold tracking-[0.28em] text-white/75">
        {flavor.index} / 05
      </p>
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          aria-label="Previous flavor"
          onClick={() => onStep(-1)}
          className="grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-black/15 text-white backdrop-blur-md transition hover:bg-white/15"
        >
          <Chevron direction="left" />
        </button>
        <div className="flex items-center gap-2 sm:gap-2.5">
          {FLAVORS.map((item, itemIndex) => {
            const active = itemIndex === index;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.name}`}
                aria-current={active}
                onClick={() => onSelect(itemIndex)}
                className={`relative h-11 w-11 overflow-hidden rounded-full border bg-black/20 transition duration-300 sm:h-12 sm:w-12 ${
                  active
                    ? "scale-110 border-white shadow-[0_0_0_4px_rgba(255,255,255,0.18)]"
                    : "border-white/30 opacity-80 hover:opacity-100"
                }`}
                style={{ backgroundColor: item.deep }}
              >
                <img
                  src={item.image}
                  alt=""
                  className="h-full w-full object-contain p-0.5"
                  draggable={false}
                />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-label="Next flavor"
          onClick={() => onStep(1)}
          className="grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-black/15 text-white backdrop-blur-md transition hover:bg-white/15"
        >
          <Chevron direction="right" />
        </button>
      </div>
      <p className="text-[10px] font-semibold tracking-[0.32em] text-white/70">SWIPE TO EXPLORE</p>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
      <path
        d={direction === "left" ? "M12 4 L6 10 L12 16" : "M8 4 L14 10 L8 16"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
