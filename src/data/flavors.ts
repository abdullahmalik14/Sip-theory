export type SizeId = "S" | "M" | "L";
export type MilkId = "Oat" | "Almond" | "Regular" | "Coconut";
export type Sweetness = 0 | 25 | 50 | 100;
export type AddInId = "shot" | "foam" | "boba";

export type Flavor = {
  id: string;
  index: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  blurb: string;
  word: string;
  basePrice: number;
  image: string;
  tags: string[];
  deep: string;
  accent: string;
  glow: string;
  edge: string;
  soft: string;
  background: string;
};

export const SIZES: { id: SizeId; label: string; detail: string; price: number }[] = [
  { id: "S", label: "S", detail: "12 oz", price: 0 },
  { id: "M", label: "M", detail: "16 oz", price: 0.75 },
  { id: "L", label: "L", detail: "20 oz", price: 1.5 },
];

export const MILKS: MilkId[] = ["Oat", "Almond", "Regular", "Coconut"];

export const SWEETNESS_LEVELS: Sweetness[] = [0, 25, 50, 100];

export const ADD_INS: { id: AddInId; label: string; price: number }[] = [
  { id: "shot", label: "Extra Shot", price: 1 },
  { id: "foam", label: "Cold Foam", price: 0.75 },
  { id: "boba", label: "Boba Pearls", price: 0.75 },
];

function backdrop(glow: string, accent: string, deep: string, edge: string) {
  return `radial-gradient(ellipse 58% 72% at 50% 44%, ${glow} 0%, ${accent} 24%, ${deep} 56%, ${edge} 100%)`;
}

export const FLAVORS: Flavor[] = [
  {
    id: "pistachio",
    index: "01",
    name: "Pistachio Jade",
    category: "ICED PISTACHIO LATTE",
    subtitle: "VELVET, NUTTY, QUIET.",
    description:
      "Crushed pistachio folded through cold milk and a ribbon of vanilla cream. Green the way a garden is green — deep, not loud.",
    blurb: "Nutty pistachio, cold milk, and vanilla cream over ice.",
    word: "PISTACHIO",
    basePrice: 6.5,
    image: "/drinks/pistachio-jade.png",
    tags: ["Crushed pistachio", "Oat milk", "Vanilla cream"],
    deep: "#0B5345",
    accent: "#138D75",
    glow: "#1ABC9C",
    edge: "#042E26",
    soft: "#D8F8EC",
    background: backdrop("#1ABC9C", "#138D75", "#0B5345", "#042E26"),
  },
  {
    id: "chai",
    index: "02",
    name: "Spiced Amber Chai",
    category: "ICED MASALA CHAI",
    subtitle: "WARM SPICE, POURED COLD.",
    description:
      "Black tea steeped with ginger, cardamom, and clove, then shaken over ice until the milk turns the color of late amber.",
    blurb: "Ginger, cardamom, and clove shaken into iced black tea.",
    word: "CHAI",
    basePrice: 6.25,
    image: "/drinks/spiced-amber.png",
    tags: ["Masala spice", "Black tea", "Cinnamon"],
    deep: "#873600",
    accent: "#C8552E",
    glow: "#E07A45",
    edge: "#4A1C08",
    soft: "#FFE1D2",
    background: backdrop("#E07A45", "#C8552E", "#873600", "#4A1C08"),
  },
  {
    id: "hibiscus",
    index: "03",
    name: "Hibiscus Ruby Fizz",
    category: "SPARKLING HIBISCUS COOLER",
    subtitle: "TART, FLORAL, ALIVE.",
    description:
      "Hibiscus petals steeped until the color turns jewel-red, lifted with citrus and a quiet sparkle that finishes clean.",
    blurb: "Steeped hibiscus, citrus, and a bright sparkling finish.",
    word: "HIBISCUS",
    basePrice: 5.75,
    image: "/drinks/hibiscus-ruby.png",
    tags: ["Hibiscus", "Citrus", "Sparkling"],
    deep: "#7B112C",
    accent: "#C41E4A",
    glow: "#E8436A",
    edge: "#3D0818",
    soft: "#FFD5E0",
    background: backdrop("#E8436A", "#C41E4A", "#7B112C", "#3D0818"),
  },
  {
    id: "yuzu",
    index: "04",
    name: "Yuzu Citrus Gold",
    category: "ICED YUZU CITRUS",
    subtitle: "BRIGHT ENOUGH TO BITE.",
    description:
      "Yuzu and sweet orange over cracked ice. Sharp, sunny, and gone before you notice the glass is empty.",
    blurb: "Yuzu and sweet orange poured over cracked ice.",
    word: "YUZU",
    basePrice: 6,
    image: "/drinks/yuzu-gold.png",
    tags: ["Yuzu", "Orange", "Cracked ice"],
    deep: "#B94E10",
    accent: "#F08A24",
    glow: "#FFB15A",
    edge: "#6E3208",
    soft: "#FFF0D6",
    background: backdrop("#FFB15A", "#F08A24", "#B94E10", "#6E3208"),
  },
  {
    id: "blueberry",
    index: "05",
    name: "Midnight Blueberry",
    category: "ICED BLUEBERRY LAVENDER",
    subtitle: "DUSK IN A GLASS.",
    description:
      "Wild blueberry and a thread of lavender, poured over ice with cold foam the color of evening.",
    blurb: "Wild blueberry, lavender, and evening-colored cold foam.",
    word: "BLUEBERRY",
    basePrice: 6.75,
    image: "/drinks/midnight-blueberry.png",
    tags: ["Blueberry", "Lavender", "Cold foam"],
    deep: "#1B2A7A",
    accent: "#374FD1",
    glow: "#6C7EF0",
    edge: "#0C1438",
    soft: "#DEE3FF",
    background: backdrop("#6C7EF0", "#374FD1", "#1B2A7A", "#0C1438"),
  },
];

export function unitPrice(basePrice: number, size: SizeId, addIns: AddInId[]) {
  const sizePrice = SIZES.find((entry) => entry.id === size)?.price ?? 0;
  const extras = addIns.reduce((sum, id) => {
    const addIn = ADD_INS.find((entry) => entry.id === id);
    return sum + (addIn?.price ?? 0);
  }, 0);
  return Math.round((basePrice + sizePrice + extras) * 100) / 100;
}

export function addInLabel(id: AddInId) {
  return ADD_INS.find((entry) => entry.id === id)?.label ?? id;
}

export function sizeDetail(id: SizeId) {
  return SIZES.find((entry) => entry.id === id);
}
