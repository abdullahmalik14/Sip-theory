import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { AddInId, MilkId, SizeId, Sweetness } from "../data/flavors";
import { withTax } from "../lib/money";

export type CartItem = {
  key: string;
  flavorId: string;
  name: string;
  image: string;
  size: SizeId;
  milk: MilkId;
  sweetness: Sweetness;
  addIns: AddInId[];
  unitPrice: number;
  qty: number;
};

export type NewCartItem = Omit<CartItem, "key" | "qty">;

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  tax: number;
  total: number;
  addItem: (item: NewCartItem) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  openCheckout: () => void;
  toast: string | null;
  dismissToast: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function itemKey(item: NewCartItem) {
  const extras = [...item.addIns].sort().join(",");
  return [item.flavorId, item.size, item.milk, item.sweetness, extras].join("|");
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((name: string) => {
    setToast(name);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const addItem = useCallback(
    (item: NewCartItem) => {
      const key = itemKey(item);
      setItems((current) => {
        const existing = current.find((entry) => entry.key === key);
        if (existing) {
          return current.map((entry) =>
            entry.key === key ? { ...entry, qty: entry.qty + 1 } : entry,
          );
        }
        return [...current, { ...item, key, qty: 1 }];
      });
      showToast(item.name);
    },
    [showToast],
  );

  const setQty = useCallback((key: string, qty: number) => {
    setItems((current) => {
      if (qty < 1) return current.filter((entry) => entry.key !== key);
      return current.map((entry) => (entry.key === key ? { ...entry, qty } : entry));
    });
  }, []);

  const remove = useCallback((key: string) => {
    setItems((current) => current.filter((entry) => entry.key !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const openCheckout = useCallback(() => {
    setCartOpen(false);
    setCheckoutOpen(true);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    const locked = cartOpen || checkoutOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, checkoutOpen]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [items],
  );
  const { tax, total } = useMemo(() => withTax(subtotal), [subtotal]);
  const count = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count,
      subtotal,
      tax,
      total,
      addItem,
      setQty,
      remove,
      clear,
      cartOpen,
      setCartOpen,
      checkoutOpen,
      setCheckoutOpen,
      openCheckout,
      toast,
      dismissToast,
    }),
    [
      items,
      count,
      subtotal,
      tax,
      total,
      addItem,
      setQty,
      remove,
      clear,
      cartOpen,
      checkoutOpen,
      openCheckout,
      toast,
      dismissToast,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
