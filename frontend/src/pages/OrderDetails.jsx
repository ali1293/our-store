import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { BACKEND_URL } from "../api.js";

function OrderDetails({ token }) {
  const { id } = useParams();

  return (
    <OrderDetailsContent
      key={`${id}:${token ?? "guest"}`}
      id={id}
      token={token}
    />
  );
}

function OrderDetailsContent({ id, token }) {

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;

const controller = new AbortController();

    async function loadOrder() {
      try {
        const response = await fetch(
          `${BACKEND_URL}/api/orders/${id}`,
          {
            headers: {
              Accept: 'application/json',
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 401
              ? 'Please log in again to view this order.'
              : response.status === 404
                ? 'Order not found.'
                : 'Could not load this order.'
          );
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setOrder(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message || 'Could not load this order.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadOrder();

    return () => controller.abort();
  }, [id, token]);
return (
  <main className="order-details-page">
    <Link className="back-link" to="/orders">
      <span aria-hidden="true">←</span> Back to My Orders
    </Link>

    <header className="cart-heading">
      <span className="collection-eyebrow">YOUR PURCHASE</span>
      <h1>Order Details</h1>
      <p>Review the items and status of your order.</p>
    </header>

    {!token ? (
      <section className="cart-empty">
        <h2>Please log in to continue.</h2>
        <p>Log in to view your order details.</p>
        <Link className="cart-checkout-link" to="/login">
          Go to Login
        </Link>
      </section>
    ) : (
      <>
        {loading && <p role="status">Loading order...</p>}
        {error && <p role="alert">{error}</p>}

        {!loading && !error && order && (
          <div className="cart-layout">
            <section
              className="checkout-items"
              aria-labelledby="ordered-products-title"
            >
              <div className="cart-list-heading">
                <h2 id="ordered-products-title">Ordered Products</h2>
              </div>

              {order.items.map((item) => (
                <article className="checkout-product" key={item.id}>
                  <div>
                    <h3>
                      {item.product?.name ?? 'Product no longer available'}
                    </h3>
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
            </section>

            <section
              className="cart-summary"
              aria-labelledby="order-summary-title"
            >
              <h2 id="order-summary-title">Order Summary</h2>

              <div className="cart-summary-row">
                <span>Order number</span>
                <strong>#{order.id}</strong>
              </div>

              <div className="cart-summary-row order-details-status-row">
                <span>Status</span>
                <span className={`order-status status-${order.status}`}>
                  {order.status}
                </span>
              </div>

              <div className="cart-summary-total">
                <span>Total</span>
                <strong>${Number(order.total).toFixed(2)}</strong>
              </div>

              <Link className="cart-checkout-link" to="/products">
                Continue Shopping <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        )}
      </>
    )}
  </main>
);
};

export default OrderDetails;