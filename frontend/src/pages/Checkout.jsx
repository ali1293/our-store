import { Link } from 'react-router-dom';
import { useState } from 'react';
import { BACKEND_URL } from "../api.js";

function Checkout({ cart, token, clearCart }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  async function handlePlaceOrder() {
    if (loading || order) return;

    setError('');

    if (!token) {
      setError('Please log in before placing your order.');
      return;
    }

    if (cart.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    const items = cart.map((item) => ({
      product_id: item.id,
      quantity: item.quantity,
    }));

    setLoading(true);

    try {
      const response = await fetch(
        `${BACKEND_URL}/api/checkout`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ items }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Could not place your order.');
        return;
      }

      setOrder(data.order);
      clearCart();
    } catch {
      setError(
        'Could not confirm your order. Check your orders before trying again.'
      );
    } finally {
      setLoading(false);
    }
  }

  if (order) {
  return (
    <main className="order-confirmation-page">
      <section className="order-confirmation">
        <span className="confirmation-icon" aria-hidden="true">
          ✓
        </span>

        <span className="collection-eyebrow">ORDER CONFIRMED</span>
        <h1>Thank you for your order.</h1>
        <p role="status">Your order has been placed successfully.</p>

        <dl className="confirmation-details">
          <div>
            <dt>Order number</dt>
            <dd>#{order.id}</dd>
          </div>

          <div>
            <dt>Total</dt>
            <dd>${Number(order.total).toFixed(2)}</dd>
          </div>

          <div>
            <dt>Status</dt>
            <dd>{order.status}</dd>
          </div>
        </dl>

        <div className="confirmation-actions">
          <Link
            className="cart-checkout-link"
            to={`/orders/${order.id}`}
          >
            View Order
          </Link>

          <Link className="view-cart-link" to="/products">
            Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}

  if (cart.length === 0) {
    return (
      <main>
        <h1>Checkout</h1>
        <p>Your cart is empty. Add products before checking out.</p>
        <Link to="/products">Browse Products</Link>
      </main>
    );
  }

  if (!token) {
    return (
      <main>
        <h1>Checkout</h1>
        <p>Please log in before placing your order.</p>
        <Link to="/login">Go to Login</Link>
        {' | '}
        <Link to="/cart">Back to Cart</Link>
      </main>
    );
  }

 return (
  <main className="checkout-page">
    <header className="cart-heading">
      <span className="collection-eyebrow">ONE LAST LOOK</span>
      <h1>Checkout</h1>
      <p>Review your selection, then place your order.</p>
    </header>

    {error && <p role="alert">{error}</p>}

    <div className="cart-layout">
      <section className="checkout-items" aria-labelledby="review-title">
        <div className="cart-list-heading">
          <h2 id="review-title">Your selection</h2>
          <Link to="/cart">Edit Cart</Link>
        </div>

        {cart.map((item) => (
          <article className="checkout-product" key={item.id}>
            <div>
              <h3>{item.name}</h3>
              <p>
                ${Number(item.price).toFixed(2)} each
                {' · '}Quantity: {item.quantity}
              </p>
            </div>

            <strong>
              ${(Number(item.price) * item.quantity).toFixed(2)}
            </strong>
          </article>
        ))}

        <Link className="back-link" to="/cart">
          <span aria-hidden="true">←</span> Back to Cart
        </Link>
      </section>

      <section className="cart-summary" aria-labelledby="checkout-summary">
        <h2 id="checkout-summary">Order Summary</h2>

        <div className="cart-summary-row">
          <span>Subtotal</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <div className="cart-summary-total">
          <span>Total</span>
          <strong>${total.toFixed(2)}</strong>
        </div>

        <button
          className="checkout-place-order"
          type="button"
          onClick={handlePlaceOrder}
          disabled={loading}
        >
          {loading ? 'Placing order...' : 'Place Order'}
        </button>

        <p className="cart-summary-note">
          Clicking Place Order submits your order.
          Product prices and availability are checked before confirmation.
        </p>
      </section>
    </div>
  </main>
);
}

export default Checkout;