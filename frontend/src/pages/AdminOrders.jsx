import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BACKEND_URL } from "../api.js";

function AdminOrders({ token, user }) {
  return (
    <AdminOrdersContent
      key={`${token ?? "guest"}:${Boolean(user?.is_admin)}`}
      token={token}
      user={user}
    />
  );
}

function AdminOrdersContent({ token, user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token || !user?.is_admin) return;

    const controller = new AbortController();

   

    async function loadOrders() {
      try {
        const response = await fetch(
         `${BACKEND_URL}/api/admin/orders`,
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Could not load orders.");
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setOrders(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message || "Could not load orders.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadOrders();

    return () => controller.abort();
  }, [token, user?.is_admin]);

  if (!token) {
    return (
      <main>
        <h1>Manage Orders</h1>
        <p>Please log in to continue.</p>
        <Link to="/login">Go to Login</Link>
      </main>
    );
  }

  if (!user) {
    return (
      <main>
        <h1>Manage Orders</h1>
        <p>Waiting for your account details...</p>
      </main>
    );
  }

  if (!user.is_admin) {
    return (
      <main>
        <h1>Access denied</h1>
        <p>This page is available for administrators only.</p>
        <Link to="/products">Back to Products</Link>
      </main>
    );
  }

  return (
    <main className="admin-orders-page">
      <Link className="back-link" to="/admin">
        <span aria-hidden="true">←</span>
        Back to Dashboard
      </Link>

      <header className="cart-heading">
        <span className="collection-eyebrow">CUSTOMER PURCHASES</span>
        <h1>Manage Orders</h1>
        <p>Review customer orders and keep their status up to date.</p>
      </header>

      {loading && <p role="status">Loading orders...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <>
          <div className="collection-toolbar">
            <h2>Order history</h2>
            <span>
              {orders.length} {orders.length === 1 ? "order" : "orders"}
            </span>
          </div>

          {orders.length === 0 ? (
            <section className="cart-empty">
              <h2>No orders yet.</h2>
              <p>Customer purchases will appear here.</p>
            </section>
          ) : (
            <div className="admin-orders-list">
              {orders.map((order) => (
                <article className="admin-order-card" key={order.id}>
                  <div className="admin-order-identity">
                    <span className="order-history-label">ORDER</span>
                    <h2>#{order.id}</h2>

                    <span
                      className={`order-status status-${order.status}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="admin-order-customer">
                    <span className="order-history-label">CUSTOMER</span>
                    <p className="admin-order-customer-name">
                      {order.user?.name ?? "Unavailable"}
                    </p>
                    <p className="admin-order-customer-email">
                      {order.user?.email ?? "Unavailable"}
                    </p>
                  </div>

                  <div className="order-history-total">
                    <span>Total</span>
                    <strong>${Number(order.total).toFixed(2)}</strong>
                  </div>

                  <Link
                    className="view-cart-link"
                    to={`/admin/orders/${order.id}`}
                    aria-label={`View details for order ${order.id}`}
                  >
                    View Details
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default AdminOrders;