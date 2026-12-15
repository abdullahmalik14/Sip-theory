import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { addInLabel } from "../data/flavors";
import { useCart } from "../context/CartContext";
import { money } from "../lib/money";

type Fulfillment = "pickup" | "delivery";
type Payment = "card" | "apple" | "cash";

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
};

const EMPTY: FormState = { name: "", email: "", phone: "", address: "" };

export function CheckoutModal() {
  const { items, checkoutOpen, setCheckoutOpen, subtotal, tax, total, clear } = useCart();
  const [fulfillment, setFulfillment] = useState<Fulfillment>("pickup");
  const [payment, setPayment] = useState<Payment>("card");
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [order, setOrder] = useState<{ id: string; eta: string; fulfillment: Fulfillment } | null>(null);

  useEffect(() => {
    if (!checkoutOpen) {
      setOrder(null);
      setErrors({});
    }
  }, [checkoutOpen]);

  useEffect(() => {
    if (fulfillment === "delivery" && payment === "cash") setPayment("card");
  }, [fulfillment, payment]);

  useEffect(() => {
    if (!checkoutOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCheckoutOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [checkoutOpen, setCheckoutOpen]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function placeOrder() {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2) next.name = "Add the name for the cup.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email.";
    if (form.phone.trim().length < 7) next.phone = "Add a phone number.";
    if (fulfillment === "delivery" && form.address.trim().length < 6) {
      next.address = "Add a delivery address.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const id = `ST-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    setOrder({
      id,
      fulfillment,
      eta: fulfillment === "delivery" ? "28–40 min" : "12–18 min",
    });
  }

  function backToMenu() {
    clear();
    setForm(EMPTY);
    setOrder(null);
    setCheckoutOpen(false);
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <motion.div className="fixed inset-0 z-[90] flex items-end justify-center p-3 sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="Close checkout"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCheckoutOpen(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
            data-testid="checkout-modal"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative z-10 max-h-[min(90vh,860px)] w-full max-w-lg overflow-y-auto no-scrollbar rounded-3xl border border-white/15 bg-[#121214]/95 text-white shadow-2xl backdrop-blur-xl"
          >
            <AnimatePresence mode="wait">
              {order ? (
                <motion.div
                  key="confirmed"
                  data-testid="order-confirmed"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="px-6 py-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 340, damping: 16 }}
                    className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-[#16140f]"
                  >
                    <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
                      <path d="M5 12.5 9.2 17 19 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.div>
                  <p className="mt-6 text-[10px] font-semibold tracking-[0.28em] text-white/45">ORDER CONFIRMED</p>
                  <h2 className="mt-2 font-serif text-5xl leading-none">It’s in motion.</h2>
                  <p className="mt-4 text-sm text-white/70">
                    Order <span className="font-semibold text-white">{order.id}</span>
                  </p>
                  <p className="mt-1 text-sm text-white/70">
                    {order.fulfillment === "delivery" ? "Delivery" : "Pickup"} · {order.eta}
                  </p>
                  <p className="mx-auto mt-4 max-w-xs text-xs leading-relaxed text-white/45">
                    Demo checkout only. Nothing was charged and no order left this browser.
                  </p>
                  <button
                    type="button"
                    data-testid="back-to-menu"
                    onClick={backToMenu}
                    className="mt-7 rounded-full bg-white px-6 py-3 text-[12px] font-semibold tracking-[0.16em] text-[#16140f]"
                  >
                    BACK TO MENU
                  </button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.28em] text-white/45">CHECKOUT</p>
                      <h2 id="checkout-title" className="font-serif text-4xl leading-none">
                        Almost yours
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCheckoutOpen(false)}
                      className="rounded-full border border-white/20 px-3 py-1 text-[11px] tracking-[0.16em] text-white/80 hover:bg-white/10"
                    >
                      CLOSE
                    </button>
                  </div>

                  <div className="space-y-5 px-5 py-5 sm:px-6">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                      <ul className="space-y-2">
                        {items.map((item) => (
                          <li key={item.key} className="flex items-center justify-between gap-3 text-sm">
                            <span className="min-w-0">
                              <span className="font-medium">{item.qty}× {item.name}</span>
                              <span className="mt-0.5 block truncate text-[11px] text-white/50">
                                {item.size} · {item.milk} · {item.sweetness}%
                                {item.addIns.length ? ` · ${item.addIns.map(addInLabel).join(", ")}` : ""}
                              </span>
                            </span>
                            <span className="shrink-0">{money(item.unitPrice * item.qty)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-sm">
                        <span className="text-white/60">Total with tax</span>
                        <span className="font-semibold">{money(total)}</span>
                      </div>
                      <p className="mt-1 text-[11px] text-white/40">
                        {money(subtotal)} + {money(tax)} estimated tax
                      </p>
                    </div>

                    <div>
                      <p className="mb-2 text-[10px] font-semibold tracking-[0.22em] text-white/50">HOW YOU’LL GET IT</p>
                      <div className="grid grid-cols-2 gap-2">
                        <Segment active={fulfillment === "pickup"} onClick={() => setFulfillment("pickup")}>
                          Pickup
                        </Segment>
                        <Segment active={fulfillment === "delivery"} onClick={() => setFulfillment("delivery")}>
                          Delivery
                        </Segment>
                      </div>
                    </div>

                    <form
                      className="space-y-3"
                      onSubmit={(event) => {
                        event.preventDefault();
                        placeOrder();
                      }}
                    >
                      <Field label="Full name" error={errors.name}>
                        <input
                          value={form.name}
                          autoComplete="name"
                          onChange={(event) => update("name", event.target.value)}
                          className={inputClass}
                        />
                      </Field>
                      <Field label="Email" error={errors.email}>
                        <input
                          type="email"
                          value={form.email}
                          autoComplete="email"
                          onChange={(event) => update("email", event.target.value)}
                          className={inputClass}
                        />
                      </Field>
                      <Field label="Phone" error={errors.phone}>
                        <input
                          type="tel"
                          value={form.phone}
                          autoComplete="tel"
                          onChange={(event) => update("phone", event.target.value)}
                          className={inputClass}
                        />
                      </Field>
                      <AnimatePresence initial={false}>
                        {fulfillment === "delivery" && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <Field label="Delivery address" error={errors.address}>
                              <textarea
                                value={form.address}
                                rows={2}
                                autoComplete="street-address"
                                onChange={(event) => update("address", event.target.value)}
                                className={`${inputClass} resize-none`}
                              />
                            </Field>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div>
                        <p className="mb-2 text-[10px] font-semibold tracking-[0.22em] text-white/50">PAYMENT</p>
                        <div className="flex flex-wrap gap-2">
                          <Segment active={payment === "card"} onClick={() => setPayment("card")}>
                            Credit Card
                          </Segment>
                          <Segment active={payment === "apple"} onClick={() => setPayment("apple")}>
                            Apple Pay
                          </Segment>
                          <Segment
                            active={payment === "cash"}
                            disabled={fulfillment === "delivery"}
                            onClick={() => setPayment("cash")}
                          >
                            Cash on Pickup
                          </Segment>
                        </div>
                        {payment === "card" && (
                          <div className="mt-3 grid grid-cols-3 gap-2">
                            <input aria-label="Card number" placeholder="Card number" className={`${inputClass} col-span-3`} />
                            <input aria-label="Expiry" placeholder="MM/YY" className={inputClass} />
                            <input aria-label="CVC" placeholder="CVC" className={`${inputClass} col-span-2`} />
                          </div>
                        )}
                        <p className="mt-2 text-[11px] leading-relaxed text-white/40">
                          UI-only checkout. No payment is taken.
                        </p>
                      </div>

                      <button
                        type="submit"
                        data-testid="place-order"
                        className="w-full rounded-full bg-white py-3 text-[12px] font-semibold tracking-[0.18em] text-[#16140f]"
                      >
                        PLACE ORDER
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/30 focus:border-white/50";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-medium tracking-wide text-white/70">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[11px] text-[#ffb4c0]">{error}</span>}
    </label>
  );
}

function Segment({
  active,
  disabled,
  onClick,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`rounded-full border px-3 py-2 text-[12px] font-semibold transition ${
        active ? "border-white bg-white text-[#16140f]" : "border-white/25 text-white/85 hover:bg-white/10"
      } disabled:cursor-not-allowed disabled:opacity-35`}
    >
      {children}
    </button>
  );
}
