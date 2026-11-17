import {Link,useParams} from 'react-router-dom';
import { useState,useEffect } from 'react';
import { BACKEND_URL } from "../api.js";
function AdminOrderDetails({ token, user }) {
  const { id } = useParams();

  return (
    <AdminOrderDetailsContent
      key={`${id}:${token ?? "guest"}:${Boolean(user?.is_admin)}`}
      id={id}
      token={token}
      user={user}
    />
  );
}

function AdminOrderDetailsContent({ id, token, user }) {
    const [status,setStatus]=useState('');
    const [saving,setSaving]=useState(false);
    const [saveError,setSaveError]=useState('');
    const [success,setSuccess]=useState('');
    
    const [order,setOrder]=useState(null);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState('');
    useEffect(()=>{
        if(!token ||!user?.is_admin)return;
        const controller= new AbortController();
      
        async function loadOrder() {
            try{
                const response=await fetch(
                        	`${BACKEND_URL}/api/admin/orders/${id}`,
                        {
                            headers:{
                                Accept:'application/json',
                                Authorization:`Bearer ${token}`,
                            },
                            signal:controller.signal,
                        }
                );
                if(!response.ok){
                    throw new Error(response.status===404?'Order not found':'Could not load this order');
                }
                const data=await response.json();
            if(!controller.signal.aborted){
                setOrder(data);
                setStatus(data.status);
            }

            }
            catch (error) {
      if (!controller.signal.aborted) {
        setError(error.message || 'Could not load this order.');
      }
        }
        finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
}
loadOrder();
return()=>controller.abort();
    },[id,token,user?.is_admin]);

    async function handleUpdateStatus() {
        if(saving) return;
        setSaveError('');
        setSuccess('');
        if(!token ||!user?.is_admin){
            setSaveError('You must be logged in as an adminstator');
            return;
        }
        setSaving(true);
        try{
            const response=await fetch(
               	`${BACKEND_URL}/api/admin/orders/${id}/status`,
                {
                    method:'PATCH',
                    headers:{
                        'Content-Type':'application/json',
                        Accept:'application/json',
                        Authorization:`Bearer ${token}`,
                    },
                    body:JSON.stringify({status}),
                }
            );
            const data=await response.json();
            if(!response.ok){
                setSaveError(data.message || 'Could not update the status');
                return;
            }
            setOrder((currentOrder)=>({
                ...currentOrder,
                ...data.order,
            }));
            setStatus(data.order.status);
            setSuccess('Order status updated successfully');
        }
        catch{
            setSaveError(
                  'Could not confirm the update. Refresh to check the saved status.'
            );

        }
        finally{
            setSaving(false);
        }
    }
    if(!token){
        return(
            <main>
                <h1>Order Details</h1>
                <p>please login to continue.</p>
                <Link to="/login">Go to Login</Link>
            </main>
        );
    }
    if(!user){
        return(
            <main>
                <h1>Order Details</h1>
                <p>Waiting for your account details</p>

            </main>
        );
    }
    if(!user.is_admin){
        return(
            <main>
                <h1>Access denied </h1>
                <p>This page is avaialble for adminstator only.</p>
                <Link to="/products">Back to Products</Link>
            </main>
        );
    }
 return (
  <main className="admin-order-details-page">
    <Link className="back-link" to="/admin/orders">
      <span aria-hidden="true">←</span>
      Back to Manage Orders
    </Link>

    <header className="cart-heading">
      <span className="collection-eyebrow">CUSTOMER PURCHASE</span>
      <h1>Order Details</h1>
      <p>Review the customer, ordered products, and order status.</p>
    </header>

    {loading && <p role="status">Loading order...</p>}
    {error && <p role="alert">{error}</p>}

    {!loading && !error && order && (
      <div className="cart-layout">
        <div className="admin-order-content">
          <section
            className="admin-customer-panel"
            aria-labelledby="customer-title"
          >
            <span className="collection-eyebrow">CUSTOMER DETAILS</span>
            <h2 id="customer-title">
              {order.user?.name ?? "Unavailable"}
            </h2>
            <p>{order.user?.email ?? "Email unavailable"}</p>
          </section>

          <section className="checkout-items">
            <div className="cart-list-heading">
              <h2>Ordered Products</h2>
            </div>

            {order.items.map((item) => (
              <article className="checkout-product" key={item.id}>
                <div>
                  <h3>
                    {item.product?.name ?? "Product no longer available"}
                  </h3>
                  <p>
                    ${Number(item.price).toFixed(2)} each
                    {" · "}
                    Quantity: {item.quantity}
                  </p>
                </div>

                <strong>
                  ${(Number(item.price) * item.quantity).toFixed(2)}
                </strong>
              </article>
            ))}
          </section>
        </div>

        <section
          className="cart-summary"
          aria-labelledby="order-summary-title"
        >
          <h2 id="order-summary-title">Order Summary</h2>

          <div className="summary-row">
            <span>Order number</span>
            <strong>#{order.id}</strong>
          </div>

          <div className="summary-row admin-order-status-row">
            <span>Current status</span>
            <span className={`order-status status-${order.status}`}>
              {order.status}
            </span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>${Number(order.total).toFixed(2)}</strong>
          </div>

          <div className="admin-status-editor">
            <label htmlFor="status">Change status</label>

            <select
              id="status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              disabled={saving}
            >
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
            </select>

            <button
              type="button"
              onClick={handleUpdateStatus}
              disabled={saving || status === order.status}
            >
              {saving ? "Saving..." : "Save Status"}
            </button>

            {saveError && <p role="alert">{saveError}</p>}
            {success && <p role="status">{success}</p>}
          </div>
        </section>
      </div>
    )}
  </main>
);
}
export default AdminOrderDetails;