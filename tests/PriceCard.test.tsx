import { render, screen } from "@testing-library/react";
import PriceCard from "@/components/PriceCard";

// datos correctos 
describe("PriceCard — cuando recibe datos válidos", () => {
 
  beforeEach(() => {
    render(
      <PriceCard productName="Leche entera" unitPrice={100} quantity={5} />
    );
  });

  test("muestra el nombre del producto", () => {
    const nombre = screen.getByTestId("product-name");
    expect(nombre.textContent).toBe("Leche entera");
  });

  test("muestra el subtotal correcto (100 × 5 = 500)", () => {
    const subtotal = screen.getByTestId("subtotal");
    expect(subtotal.textContent).toContain("500.00");
  });

  test("muestra el IVA correcto (19% de 500 = 95)", () => {
    const iva = screen.getByTestId("iva");
    expect(iva.textContent).toContain("95.00");
  });

  test("muestra el total correcto (500 + 95 = 595)", () => {
    const total = screen.getByTestId("total");
    expect(total.textContent).toContain("595.00");
  });

  test("la tarjeta principal aparece en pantalla", () => {
    const card = screen.getByTestId("price-card");
    expect(card).toBeTruthy();
  });
});

//  datos inválidos
describe("PriceCard — cuando los datos son inválidos", () => {
  test("muestra mensaje de error si el precio es 0", () => {
    render(
      <PriceCard productName="Arroz" unitPrice={0} quantity={3} />
    );
    const errorBox = screen.getByTestId("price-card-error");
    expect(errorBox).toBeTruthy();
  });

  test("muestra mensaje de error si el precio es negativo", () => {
    render(
      <PriceCard productName="Arroz" unitPrice={-10} quantity={3} />
    );
    const errorBox = screen.getByTestId("price-card-error");
    expect(errorBox).toBeTruthy();
  });

  test("muestra mensaje de error si la cantidad es 0", () => {
    render(
      <PriceCard productName="Arroz" unitPrice={50} quantity={0} />
    );
    const errorBox = screen.getByTestId("price-card-error");
    expect(errorBox).toBeTruthy();
  });

  test("muestra mensaje de error si el nombre del producto está vacío", () => {
    render(
      <PriceCard productName="" unitPrice={50} quantity={3} />
    );
    const errorBox = screen.getByTestId("price-card-error");
    expect(errorBox).toBeTruthy();
  });

  test("NO muestra la tarjeta de precio cuando hay error", () => {
    render(
      <PriceCard productName="" unitPrice={0} quantity={0} />
    );
    const card = screen.queryByTestId("price-card");
    expect(card).toBeNull();
  });
});


describe("PriceCard — snapshot", () => {
  test("el componente luce igual que la última vez que se aprobó", () => {
    const { asFragment } = render(
      <PriceCard productName="Café molido" unitPrice={25} quantity={4} />
    );
    expect(asFragment()).toMatchSnapshot();
  });
});