export function money(value: number) {
  return `$${value.toFixed(2)}`;
}

export const TAX_RATE = 0.085;

export function withTax(subtotal: number) {
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  return { tax, total: Math.round((subtotal + tax) * 100) / 100 };
}
