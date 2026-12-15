import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { addInLabel } from "../data/flavors";
import { useCart } from "../context/CartContext";
import { money } from "../lib/money";

export function CartModal() {
  const {
    items,
    cartOpen,
    setCartOpen,
    setQty,
    remove,
    subtotal,
    tax,
    total,
    openCheckout,
  } = useCart();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, setCartOpen]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="Close cart"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            data-testid="cart-modal"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="relative z-10 flex max-h-[min(88vh,820px)] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#121214]/95 text-white shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.28em] text-white/45">YOUR ORDER</p>
                <h2 id="cart-title" className="font-serif text-4xl leading-none">
                  Cart
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full border border-white/20 px-3 py-1 text-[11px] tracking-[0.16em] text-white/80 hover:bg-white/10"
              >
                CLOSE
              </button>
            </div>

            {items.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <p className="font-serif text-4xl">The bag is empty.</p>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-white/60">
                  Swipe a flavor, make it yours, and it will wait for you here.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-6 rounded-full bg-white px-5 py-2.5 text-[12px] font-semibold tracking-[0.16em] text-[#16140f]"
                >
                  BROWSE THE MENU
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto no-scrollbar px-5 py-4 sm:px-6">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                      <img
                        src={item.image}
                        alt=""
                        className="h-20 w-16 shrink-0 object-contain"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <p className="font-serif text-2xl leading-none">{item.name}</p>
                          <p className="text-sm font-semibold">{money(item.unitPrice * item.qty)}</p>
                        </div>
                        <p className="mt-1 text-[12px] leading-relaxed text-white/60">
                          {item.size} · {item.milk} · {item.sweetness}%
                          {item.addIns.length > 0
                            ? ` · ${item.addIns.map((id) => addInLabel(id)).join(", ")}`
                            : ""}
                        </p>
                        <p className="text-[11px] text-white/40">{money(item.unitPrice)} each</p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="inline-flex items-center rounded-full border border-white/20">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.name}`}
                              onClick={() => setQty(item.key, item.qty - 1)}
                              className="h-8 w-8 text-lg leading-none"
                            >
                              −
                            </button>
                            <span className="min-w-5 text-center text-sm">{item.qty}</span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.name}`}
                              onClick={() => setQty(item.key, item.qty + 1)}
                              className="h-8 w-8 text-lg leading-none"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(item.key)}
                            className="text-[11px] tracking-[0.14em] text-white/50 hover:text-white"
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-white/10 px-5 py-4 sm:px-6">
                  <Row label="Subtotal" value={money(subtotal)} />
                  <Row label="Estimated tax" value={money(tax)} />
                  <Row label="Total" value={money(total)} strong />
                  <button
                    type="button"
                    data-testid="checkout-button"
                    onClick={openCheckout}
                    className="mt-4 w-full rounded-full bg-white py-3 text-[12px] font-semibold tracking-[0.18em] text-[#16140f] transition hover:scale-[1.01]"
                  >
                    PROCEED TO CHECKOUT
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-center justify-between py-1 ${strong ? "mt-1 text-lg" : "text-sm text-white/70"}`}>
      <span className={strong ? "font-serif text-2xl text-white" : ""}>{label}</span>
      <span className={strong ? "font-semibold" : ""}>{value}</span>
    </div>
  );
}
