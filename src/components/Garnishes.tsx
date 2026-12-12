import { AnimatePresence, motion } from "framer-motion";

type Piece = {
  id: string;
  kind: Kind;
  left: string;
  top: string;
  size: number;
  drift: number;
  spin: number;
  duration: number;
  delay: number;
  layer: "back" | "front";
  color?: string;
  accent?: string;
};

type Kind =
  | "leaf"
  | "ice"
  | "nut"
  | "splash"
  | "cinnamon"
  | "star"
  | "bloom"
  | "petal"
  | "bubble"
  | "citrus"
  | "wedge"
  | "berry"
  | "lavender"
  | "droplet";

const SETS: Record<string, Piece[]> = {
  pistachio: [
    { id: "l1", kind: "leaf", left: "-6%", top: "8%", size: 92, drift: 14, spin: 8, duration: 6.2, delay: 0, layer: "back", color: "#D5F5E3", accent: "#0B5345" },
    { id: "l2", kind: "leaf", left: "72%", top: "62%", size: 78, drift: 12, spin: -7, duration: 5.4, delay: 0.4, layer: "front", color: "#A9E6C9", accent: "#0B5345" },
    { id: "i1", kind: "ice", left: "78%", top: "12%", size: 64, drift: 10, spin: 6, duration: 5.8, delay: 0.2, layer: "back" },
    { id: "i2", kind: "ice", left: "-2%", top: "58%", size: 52, drift: 11, spin: -5, duration: 6.6, delay: 0.8, layer: "front" },
    { id: "n1", kind: "nut", left: "8%", top: "30%", size: 54, drift: 9, spin: 10, duration: 5.1, delay: 0.15, layer: "front" },
    { id: "s1", kind: "splash", left: "68%", top: "40%", size: 86, drift: 8, spin: -4, duration: 6.8, delay: 0.3, layer: "back", color: "#E9FFF6" },
  ],
  chai: [
    { id: "c1", kind: "cinnamon", left: "-8%", top: "16%", size: 118, drift: 10, spin: 6, duration: 6.4, delay: 0, layer: "back" },
    { id: "c2", kind: "star", left: "76%", top: "18%", size: 58, drift: 12, spin: 12, duration: 7, delay: 0.25, layer: "front" },
    { id: "i1", kind: "ice", left: "80%", top: "48%", size: 60, drift: 9, spin: -6, duration: 5.6, delay: 0.4, layer: "front" },
    { id: "i2", kind: "ice", left: "4%", top: "62%", size: 48, drift: 11, spin: 5, duration: 6.1, delay: 0.1, layer: "back" },
    { id: "s1", kind: "splash", left: "62%", top: "68%", size: 90, drift: 8, spin: -3, duration: 6.5, delay: 0.5, layer: "back", color: "#F6D2B8" },
    { id: "d1", kind: "droplet", left: "18%", top: "22%", size: 28, drift: 16, spin: 0, duration: 4.8, delay: 0.2, layer: "front", color: "#E7B48A" },
  ],
  hibiscus: [
    { id: "b1", kind: "bloom", left: "-4%", top: "10%", size: 88, drift: 12, spin: 7, duration: 6.3, delay: 0, layer: "back", color: "#E23B62" },
    { id: "p1", kind: "petal", left: "74%", top: "16%", size: 46, drift: 14, spin: -12, duration: 5.2, delay: 0.2, layer: "front", color: "#FF8FAB" },
    { id: "p2", kind: "petal", left: "8%", top: "68%", size: 40, drift: 11, spin: 14, duration: 5.8, delay: 0.55, layer: "front", color: "#C41E4A" },
    { id: "i1", kind: "ice", left: "78%", top: "46%", size: 58, drift: 10, spin: 5, duration: 6, delay: 0.15, layer: "back" },
    { id: "u1", kind: "bubble", left: "70%", top: "72%", size: 36, drift: 16, spin: 0, duration: 4.6, delay: 0.3, layer: "front" },
    { id: "u2", kind: "bubble", left: "16%", top: "36%", size: 24, drift: 18, spin: 0, duration: 5.1, delay: 0.7, layer: "front" },
  ],
  yuzu: [
    { id: "c1", kind: "citrus", left: "74%", top: "8%", size: 78, drift: 11, spin: 8, duration: 6.4, delay: 0, layer: "back", color: "#FFE0A8", accent: "#F08A24" },
    { id: "w1", kind: "wedge", left: "-2%", top: "58%", size: 70, drift: 10, spin: -8, duration: 5.7, delay: 0.25, layer: "front", color: "#FFD27A", accent: "#E07020" },
    { id: "l1", kind: "leaf", left: "6%", top: "14%", size: 70, drift: 13, spin: 6, duration: 6, delay: 0.1, layer: "back", color: "#D8F5A2", accent: "#3E6B24" },
    { id: "i1", kind: "ice", left: "78%", top: "48%", size: 56, drift: 9, spin: -5, duration: 5.5, delay: 0.45, layer: "front" },
    { id: "d1", kind: "droplet", left: "68%", top: "72%", size: 26, drift: 15, spin: 0, duration: 4.4, delay: 0.2, layer: "front", color: "#FFE7B8" },
    { id: "s1", kind: "splash", left: "-8%", top: "38%", size: 80, drift: 8, spin: 4, duration: 6.6, delay: 0.35, layer: "back", color: "#FFE3B0" },
  ],
  blueberry: [
    { id: "b1", kind: "berry", left: "76%", top: "12%", size: 48, drift: 12, spin: 8, duration: 5.4, delay: 0, layer: "front" },
    { id: "b2", kind: "berry", left: "4%", top: "28%", size: 40, drift: 14, spin: -6, duration: 6.1, delay: 0.3, layer: "back" },
    { id: "b3", kind: "berry", left: "70%", top: "66%", size: 36, drift: 11, spin: 10, duration: 5.2, delay: 0.55, layer: "front" },
    { id: "v1", kind: "lavender", left: "-2%", top: "48%", size: 64, drift: 10, spin: 4, duration: 6.8, delay: 0.1, layer: "back" },
    { id: "i1", kind: "ice", left: "80%", top: "38%", size: 54, drift: 9, spin: -5, duration: 5.9, delay: 0.2, layer: "front" },
    { id: "s1", kind: "splash", left: "8%", top: "70%", size: 84, drift: 8, spin: -3, duration: 6.4, delay: 0.4, layer: "back", color: "#E4D9FF" },
  ],
};

function Glyph({ piece }: { piece: Piece }) {
  const color = piece.color ?? "#ffffff";
  const accent = piece.accent ?? "#1a1a1a";
  switch (piece.kind) {
    case "leaf":
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-lg">
          <path d="M40 72C40 72 8 52 10 30C12 12 38 6 40 6C42 6 68 12 70 30C72 52 40 72 40 72Z" fill={color} />
          <path d="M40 66C40 48 40 28 40 14" stroke={accent} strokeWidth="1.4" fill="none" />
          <path d="M40 48C30 42 22 38 16 36M40 36C50 30 58 26 64 24" stroke={accent} strokeWidth="1" fill="none" opacity="0.75" />
        </svg>
      );
    case "ice":
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md">
          <path d="M22 30 L40 18 L58 30 V50 L40 62 L22 50 Z" fill="white" fillOpacity="0.22" stroke="white" strokeOpacity="0.9" strokeWidth="1.7" />
          <path d="M40 18 V40 L22 50 M40 40 L58 30" stroke="white" strokeOpacity="0.75" strokeWidth="1.2" fill="none" />
        </svg>
      );
    case "nut":
      return (
        <svg viewBox="0 0 70 70" className="h-full w-full drop-shadow-md">
          <ellipse cx="35" cy="38" rx="18" ry="22" fill="#7D9A4A" />
          <ellipse cx="35" cy="38" rx="10" ry="16" fill="#D5E6A1" />
          <path d="M35 18c2 10 2 28 0 40" stroke="#4F6A32" strokeWidth="1.3" fill="none" />
        </svg>
      );
    case "splash":
      return (
        <svg viewBox="0 0 100 70" className="h-full w-full drop-shadow-md">
          <path d="M8 40c10-20 24-24 32-8 8-18 26-16 34-2 12 6 14 20 4 30-12 10-26 4-34 12C34 64 16 62 8 54 2 48 0 42 8 40Z" fill={color} fillOpacity="0.9" />
        </svg>
      );
    case "cinnamon":
      return (
        <svg viewBox="0 0 120 46" className="h-full w-full drop-shadow-lg">
          <rect x="8" y="14" width="104" height="16" rx="8" fill="#A15A32" />
          <rect x="8" y="14" width="104" height="7" rx="4" fill="#D08A55" opacity="0.85" />
          <circle cx="20" cy="22" r="7" fill="#6B3418" />
          <circle cx="20" cy="22" r="2.6" fill="#3A1C0C" />
          <rect x="18" y="28" width="86" height="10" rx="5" fill="#8A4B28" transform="rotate(-8 60 33)" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md">
          <polygon points="40,8 47,30 70,30 51,44 58,68 40,54 22,68 29,44 10,30 33,30" fill="#7A3B16" />
          <circle cx="40" cy="40" r="5" fill="#E2B07A" />
        </svg>
      );
    case "bloom":
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-lg">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cx="40" cy="20" rx="11" ry="18" fill={color} transform={`rotate(${deg} 40 40)`} />
          ))}
          <circle cx="40" cy="40" r="6" fill="#F6D36B" />
          <circle cx="40" cy="40" r="2.2" fill="#C4552A" />
        </svg>
      );
    case "petal":
      return (
        <svg viewBox="0 0 60 70" className="h-full w-full drop-shadow-md">
          <path d="M30 66C30 66 6 46 8 28 10 12 28 6 30 6c2 0 20 6 22 22 2 18-22 38-22 38z" fill={color} />
        </svg>
      );
    case "bubble":
      return (
        <svg viewBox="0 0 40 40" className="h-full w-full">
          <circle cx="20" cy="20" r="12" fill="white" fillOpacity="0.12" stroke="white" strokeOpacity="0.85" />
          <path d="M13 14c2-2 5-2 7 0" stroke="white" strokeWidth="1.4" fill="none" />
        </svg>
      );
    case "citrus":
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-lg">
          <circle cx="40" cy="40" r="30" fill={color} />
          <circle cx="40" cy="40" r="23" fill={accent} />
          <circle cx="40" cy="40" r="4" fill={color} />
          {[0, 45, 90, 135].map((deg) => (
            <line key={deg} x1="40" y1="40" x2="40" y2="18" stroke={color} strokeWidth="1.6" transform={`rotate(${deg} 40 40)`} />
          ))}
          <circle cx="40" cy="40" r="30" fill="none" stroke="white" strokeOpacity="0.45" strokeWidth="3" />
        </svg>
      );
    case "wedge":
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-lg">
          <path d="M12 18h56c2 18-6 40-28 50C18 58 10 36 12 18z" fill={accent} />
          <path d="M16 22h48c1 14-5 32-24 42C22 54 15 36 16 22z" fill={color} />
          <path d="M40 22v42M28 26c2 12 4 24 6 36M52 26c-2 12-4 24-6 36" stroke={accent} strokeWidth="1.2" fill="none" />
        </svg>
      );
    case "berry":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-md">
          <circle cx="32" cy="36" r="18" fill="#24306E" />
          <circle cx="32" cy="34" r="16" fill="#3A4FBE" />
          <path d="M32 14c2 5 2 8 0 10-2-2-2-5 0-10z" fill="#9DDA8C" />
          <circle cx="26" cy="32" r="1.3" fill="#D6D2FF" />
          <circle cx="34" cy="30" r="1.3" fill="#D6D2FF" />
          <circle cx="30" cy="40" r="1.3" fill="#D6D2FF" />
          <circle cx="38" cy="38" r="1.2" fill="#D6D2FF" />
        </svg>
      );
    case "lavender":
      return (
        <svg viewBox="0 0 40 96" className="h-full w-full drop-shadow-md">
          <path d="M20 94V28" stroke="#6E8F6A" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <ellipse key={i} cx={20 + (i % 2 === 0 ? -4 : 4)} cy={12 + i * 5} rx="4.2" ry="6" fill={i % 2 ? "#C4B6EE" : "#9B8AD4"} />
          ))}
        </svg>
      );
    case "droplet":
      return (
        <svg viewBox="0 0 32 42" className="h-full w-full">
          <path d="M16 2C16 2 4 18 4 26a12 12 0 0 0 24 0C28 18 16 2 16 2z" fill={color} fillOpacity="0.9" />
          <path d="M12 24c1-3 3-4 5-4" stroke="white" strokeOpacity="0.7" strokeWidth="1.4" fill="none" />
        </svg>
      );
    default:
      return null;
  }
}

export function Garnishes({ flavorId, direction }: { flavorId: string; direction: number }) {
  const pieces = SETS[flavorId] ?? [];
  return (
    <AnimatePresence custom={direction} initial={false}>
      <motion.div key={flavorId} className="pointer-events-none absolute inset-0">
        {pieces.map((piece, index) => (
          <motion.div
            key={piece.id}
            className="absolute"
            style={{
              left: piece.left,
              top: piece.top,
              width: piece.size,
              height: piece.kind === "cinnamon" ? piece.size * 0.42 : piece.kind === "lavender" ? piece.size * 1.7 : piece.size,
              zIndex: piece.layer === "front" ? 20 : 0,
            }}
            initial={{
              opacity: 0,
              x: (direction > 0 ? 1 : -1) * (140 + index * 16),
              y: -24,
              scale: 0.35,
              rotate: direction > 0 ? 28 : -28,
            }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            exit={{
              opacity: 0,
              x: (direction > 0 ? -1 : 1) * (160 + index * 18),
              y: 36,
              scale: 0.3,
              rotate: direction > 0 ? -36 : 36,
            }}
            transition={{ type: "spring", stiffness: 210, damping: 22, delay: index * 0.025 }}
          >
            <motion.div
              className="h-full w-full"
              animate={{
                y: [0, -piece.drift, 0, piece.drift * 0.65, 0],
                rotate: [0, piece.spin, 0, -piece.spin * 0.8, 0],
              }}
              transition={{
                duration: piece.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: piece.delay,
              }}
            >
              <Glyph piece={piece} />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
