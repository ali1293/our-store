import { Link } from "react-router-dom";
function AdminDashboard ({token,user}){
    if(!token){
        return(
            <main>
                <h1>Admin Dashboard</h1>
                <p>Please log in to Continue.</p>
                <Link to="/login">Go to Login</Link>
            </main>
        );
    }
    if(!user){
        return(
            <main>
                <h1>Admin Dashboard</h1>
                <p>waiting for your account details...</p>
            </main>
        );
    }
    if(!user.is_admin){
        return(
            <main>
                <h1>Access denied</h1>
                <p>This page is availabe for adminstrator only.</p>
                <Link to="/products">Back to Products</Link>
            </main>
        );
    }
 return (
  <main className="admin-dashboard">
    <header className="admin-welcome">
      <div>
        <span className="auth-eyebrow">STORE MANAGEMENT</span>
        <h1>Welcome, {user.name}.</h1>
        <p>Your store, all in one place. What would you like to manage?</p>
      </div>

      <Link className="admin-store-link" to="/products">
        View Store <span aria-hidden="true">↗</span>
      </Link>
    </header>

    <section aria-labelledby="admin-tools-title">
      <div className="admin-section-heading">
        <h2 id="admin-tools-title">Manage your store</h2>
        <p>Keep your collection up to date and your orders moving.</p>
      </div>

      <div className="admin-tools-grid">
        <Link className="admin-tool-card" to="/admin/products">
          <span className="admin-tool-number" aria-hidden="true">
            01
          </span>

          <h3>Products</h3>
          <p>
            Add new pieces, update product details, and manage stock.
          </p>

          <span className="admin-tool-action">
            Manage Products <span aria-hidden="true">→</span>
          </span>
        </Link>

        <Link className="admin-tool-card" to="/admin/orders">
          <span className="admin-tool-number" aria-hidden="true">
            02
          </span>

          <h3>Orders</h3>
          <p>
            Review customer purchases, view order details, and update status.
          </p>

          <span className="admin-tool-action">
            Manage Orders <span aria-hidden="true">→</span>
          </span>
        </Link>
      </div>
    </section>
  </main>
);

}
export default AdminDashboard;