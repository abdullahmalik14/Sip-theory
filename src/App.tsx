import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CartModal } from "./components/CartModal";
import { Craft } from "./components/Craft";
import { CheckoutModal } from "./components/CheckoutModal";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { MenuSection } from "./components/MenuSection";
import { Navbar } from "./components/Navbar";
import { Story } from "./components/Story";
import { Visit } from "./components/Visit";
import { useCart } from "./context/CartContext";
import {
  FLAVORS,
  unitPrice,
  type AddInId,
  type Flavor,
  type MilkId,
  type SizeId,
  type Sweetness,
} from "./data/flavors";

export default function App() {
  const { addItem, cartOpen, checkoutOpen, setCartOpen, toast, dismissToast } = useCart();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [size, setSize] = useState<SizeId>("M");
  const [milk, setMilk] = useState<MilkId>("Oat");
  const [sweetness, setSweetness] = useState<Sweetness>(50);
  const [addIns, setAddIns] = useState<AddInId[]>([]);
  const [added, setAdded] = useState(false);

  const flavor = FLAVORS[index];
  const price = unitPrice(flavor.basePrice, size, addIns);

  function step(delta: number) {
    setDirection(delta > 0 ? 1 : -1);
    setIndex((current) => (current + delta + FLAVORS.length) % FLAVORS.length);
  }

  function selectFlavor(next: number) {
    if (next === index) return;
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  }

  function toggleAddIn(id: AddInId) {
    setAddIns((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    );
  }

  function addConfigured() {
    addItem(toCartItem(flavor, size, milk, sweetness, addIns));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  }

  function addFromMenu(menuFlavor: Flavor) {
    addItem(toCartItem(menuFlavor, "M", "Oat", 50, []));
  }

  function customize(next: number) {
    selectFlavor(next);
    document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (cartOpen || checkoutOpen) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="min-h-[100svh] bg-obsidian font-sans text-white">
      <Navbar />
      <Hero
        flavor={flavor}
        index={index}
        direction={direction}
        size={size}
        milk={milk}
        sweetness={sweetness}
        addIns={addIns}
        price={price}
        added={added}
        onSize={setSize}
        onMilk={setMilk}
        onSweetness={setSweetness}
        onToggleAddIn={toggleAddIn}
        onAdd={addConfigured}
        onSelect={selectFlavor}
        onStep={step}
      />
      <MenuSection onCustomize={customize} onAdd={addFromMenu} />
      <Marquee />
      <Story />
      <Craft />
      <Visit />
      <Footer />
      <CartModal />
      <CheckoutModal />
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-5 right-4 z-[70] flex items-center gap-3 rounded-full border border-white/15 bg-[#16161a]/95 py-2 pl-4 pr-2 text-sm shadow-2xl backdrop-blur-md sm:right-6"
          >
            <span>
              Added <span className="font-semibold">{toast}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                dismissToast();
                setCartOpen(true);
              }}
              className="rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#16140f]"
            >
              VIEW CART
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function toCartItem(
  flavor: Flavor,
  size: SizeId,
  milk: MilkId,
  sweetness: Sweetness,
  addIns: AddInId[],
) {
  return {
    flavorId: flavor.id,
    name: flavor.name,
    image: flavor.image,
    size,
    milk,
    sweetness,
    addIns: [...addIns],
    unitPrice: unitPrice(flavor.basePrice, size, addIns),
  };
}
