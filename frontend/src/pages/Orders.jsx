import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BACKEND_URL } from "../api.js";
function Orders({ token }) {
  return (
    <OrdersContent
      key={token ?? "guest"}
      token={token}
    />
  );
}

function OrdersContent({ token }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    
    if (!token) return;

const controller = new AbortController();
    async function loadOrders() {
      try {
        const response = await fetch(
          `${BACKEND_URL}/api/orders`,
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
              ? 'Please log in again to view your orders.'
              : 'Could not load your orders.'
          );
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setOrders(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message || 'Could not load your orders.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadOrders();

    return () => controller.abort();
  }, [token]);

 return (
  <main className="orders-page">
    <header className="cart-heading">
      <span className="collection-eyebrow">YOUR ACCOUNT</span>
      <h1>My Orders</h1>
      <p>Your previous orders, all in one place.</p>
    </header>

    {!token ? (
      <section className="cart-empty">
        <h2>Your orders are a login away.</h2>
        <p>Please log in to view your order history.</p>
        <Link className="cart-checkout-link" to="/login">
          Go to Login
        </Link>
      </section>
    ) : (
      <>
        {loading && <p role="status">Loading orders...</p>}
        {error && <p role="alert">{error}</p>}

        {!loading && !error && orders.length === 0 && (
          <section className="cart-empty">
            <h2>Your story starts here.</h2>
            <p>You haven’t placed any orders yet.</p>
            <Link className="cart-checkout-link" to="/products">
              Explore Collection
            </Link>
          </section>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="orders-list">
            {orders.map((order) => (
              <article className="order-history-card" key={order.id}>
                <div className="order-history-info">
                  <span className="order-history-label">ORDER</span>
                  <h2>#{order.id}</h2>

                  <span className={`order-status status-${order.status}`}>
                    {order.status}
                  </span>
                </div>

                <div className="order-history-actions">
                  <div className="order-history-total">
                    <span>Total</span>
                    <strong>${Number(order.total).toFixed(2)}</strong>
                  </div>

                  <Link
                    className="view-cart-link"
                    to={`/orders/${order.id}`}
                    aria-label={`View details for order ${order.id}`}
                  >
                    View Details <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </>
    )}
  </main>
);
}

export default Orders;