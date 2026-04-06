

const IVA_RATE = 0.19;

//Calcula el precio total con IVA.
export function calculatePriceWithIVA(unitPrice: number, quantity: number) {
  if (unitPrice <= 0 || quantity <= 0) {
    return null;
  }

  const subtotal = unitPrice * quantity;
  const iva = subtotal * IVA_RATE;
  const total = subtotal + iva;

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    iva: parseFloat(iva.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
  };
}

// Formatea un número como moneda colombiana (COP).

export function formatCOP(value: unknown): string {
  if (typeof value !== "number" || isNaN(value)) {
    return "$ 0,00";
  }
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 2,
  }).format(value);
}

// Verifica si un texto es un nombre de producto válido.
export function isValidProductName(name: unknown): boolean {
  if (typeof name !== "string") return false;
  const trimmed = name.trim();
  return trimmed.length >= 2 && trimmed.length <= 100;
}