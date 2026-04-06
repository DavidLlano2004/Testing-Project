function PriceCard({ productName, unitPrice, quantity }: { productName: string; unitPrice: number; quantity: number }) {

  if (!productName || unitPrice == null || unitPrice <= 0 || quantity == null || quantity <= 0) {
    return (
      <div data-testid="price-card-error" className="price-card price-card--error">
        <p>Datos inválidos. Verifica el nombre, precio y cantidad.</p>
      </div>
    );
  }

  const IVA_RATE = 0.19;
  const subtotal = unitPrice * quantity;
  const iva = subtotal * IVA_RATE;
  const total = subtotal + iva;

  return (
    <div data-testid="price-card" className="price-card">
      <h2 data-testid="product-name" className="price-card__name">
        {productName}
      </h2>

      <div className="price-card__details">
        <div data-testid="subtotal" className="price-card__row">
          <span>Subtotal ({quantity} unid.):</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div data-testid="iva" className="price-card__row">
          <span>IVA (19%):</span>
          <span>${iva.toFixed(2)}</span>
        </div>

        <div data-testid="total" className="price-card__row price-card__row--total">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export default PriceCard;