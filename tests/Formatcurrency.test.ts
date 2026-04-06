
import {
  calculatePriceWithIVA,
  formatCOP,
  isValidProductName,
} from "../utils/Formatcurrency";

// ─── calculatePriceWithIVA 
describe("calculatePriceWithIVA — cálculo de precio con IVA del 19%", () => {
  test("con precio 100 y cantidad 5, el subtotal es 500", () => {
    const resultado = calculatePriceWithIVA(100, 5)!;  // ← ! al final
    expect(resultado.subtotal).toBe(500);
  });

  test("con precio 100 y cantidad 5, el IVA es 95", () => {
    const resultado = calculatePriceWithIVA(100, 5)!;
    expect(resultado.iva).toBe(95);
  });

  test("con precio 100 y cantidad 5, el total es 595", () => {
    const resultado = calculatePriceWithIVA(100, 5)!;
    expect(resultado.total).toBe(595);
  });

  test("con precio 50 y cantidad 2, el total es 119", () => {
    const resultado = calculatePriceWithIVA(50, 2)!;
    expect(resultado.total).toBe(119);
  });

  // Los casos null NO necesitan el ! porque ahí sí esperamos null
  test("retorna null si el precio es 0 (caso límite)", () => {
    const resultado = calculatePriceWithIVA(0, 5);
    expect(resultado).toBeNull();
  });

  test("retorna null si el precio es negativo", () => {
    const resultado = calculatePriceWithIVA(-100, 5);
    expect(resultado).toBeNull();
  });

  test("retorna null si la cantidad es 0 (caso límite)", () => {
    const resultado = calculatePriceWithIVA(100, 0);
    expect(resultado).toBeNull();
  });

  test("retorna null si la cantidad es negativa", () => {
    const resultado = calculatePriceWithIVA(100, -3);
    expect(resultado).toBeNull();
  });
});

// ─── formatCOP 
describe("formatCOP — formateo de número a moneda colombiana", () => {
  test("formatea 595 como moneda COP", () => {
    const resultado = formatCOP(595);
    // Debe contener el símbolo de pesos y el número
    expect(resultado).toContain("595");
  });

  test("retorna '$ 0,00' si el valor es 0", () => {
    const resultado = formatCOP(0);
    expect(resultado).toContain("0");
  });

  test("retorna '$ 0,00' si el valor no es un número", () => {
    const resultado = formatCOP("no soy un número");
    expect(resultado).toBe("$ 0,00");
  });

  test("retorna '$ 0,00' si el valor es NaN", () => {
    const resultado = formatCOP(NaN);
    expect(resultado).toBe("$ 0,00");
  });
});

// ─── isValidProductName ───────────────────────────────────────────────────────
describe("isValidProductName — validación del nombre del producto", () => {
  test("'Leche entera' es un nombre válido", () => {
    expect(isValidProductName("Leche entera")).toBe(true);
  });

  test("un nombre vacío NO es válido", () => {
    expect(isValidProductName("")).toBe(false);
  });

  test("un solo carácter NO es válido (mínimo 2 caracteres)", () => {
    expect(isValidProductName("A")).toBe(false);
  });

  test("un nombre con espacios al inicio/fin sigue siendo válido si tiene contenido", () => {
    expect(isValidProductName("  Café  ")).toBe(true);
  });

  test("un número como nombre NO es válido (no es string)", () => {
    expect(isValidProductName(123)).toBe(false);
  });

  test("null NO es un nombre válido", () => {
    expect(isValidProductName(null)).toBe(false);
  });
});