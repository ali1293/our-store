import { Link } from 'react-router-dom';

function Cart({ cart, removeFromCart, clearCart, updateQuantity }) {
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const itemCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <main className="cart-page">
      <header className="cart-heading">
        <span className="collection-eyebrow">YOUR SELECTION</span>
        <h1>Shopping Cart</h1>
        <p>Review your favourites before checking out.</p>
      </header>

      {cart.length === 0 ? (
        <section className="cart-empty">
          <h2>Your cart is waiting.</h2>
          <p>Explore the collection and find something you love.</p>
          <Link className="cart-checkout-link" to="/products">
            Explore Collection <span aria-hidden="true">→</span>
          </Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Cart items">
            <div className="cart-list-heading">
              <h2>
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </h2>

              <button
                className="cart-text-button"
                type="button"
                onClick={clearCart}
              >
                Clear Cart
              </button>
            </div>

            {cart.map((item) => (
              <article className="cart-product" key={item.id}>
                <div className="cart-product-info">
                  <Link
                    className="cart-product-name"
                    to={`/products/${item.id}`}
                  >
                    <h3>{item.name}</h3>
                  </Link>

                  <p className="cart-unit-price">
                    ${Number(item.price).toFixed(2)} each
                  </p>

                  <button
                    className="cart-text-button cart-remove"
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    Remove
                  </button>
                </div>

                <div className="cart-product-controls">
                  <div
                    className="cart-quantity"
                    role="group"
                    aria-label={`Quantity for ${item.name}`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.stock}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <p className="cart-subtotal">
                    <span className="cart-subtotal-label">Subtotal</span>
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </p>
                </div>
              </article>
            ))}

            <Link className="back-link" to="/products">
              <span aria-hidden="true">←</span> Continue shopping
            </Link>
          </section>

          <section className="cart-summary" aria-labelledby="summary-title">
            <h2 id="summary-title">Order Summary</h2>

            <div className="cart-summary-row">
              <span>Items ({itemCount})</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="cart-summary-total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <Link className="cart-checkout-link" to="/checkout">
              Proceed to Checkout <span aria-hidden="true">→</span>
            </Link>

            <p className="cart-summary-note">
              Review your order in the next step before placing it.
            </p>
          </section>
        </div>
      )}
    </main>
  );
}

export default Cart;