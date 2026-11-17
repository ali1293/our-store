import { useState,useEffect } from "react";
import { Link } from "react-router-dom";
import { BACKEND_URL } from "../api.js";
function AdminProducts({ token, user }) {
  return (
    <AdminProductsContent
      key={`${token ?? "guest"}:${Boolean(user?.is_admin)}`}
      token={token}
      user={user}
    />
  );
}

function AdminProductsContent({ token, user }) {
    const [products,setProducts]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState('');
    const [deletingId,setDeletingId]=useState(null);
    const [deleteError,setDeleteError]=useState('');
    useEffect (()=>{    
        if(!token ||!user?.is_admin) return;
        const controller=new AbortController();
      
        async function loadProducts() {
            try{
                const response=await fetch(
                    	`${BACKEND_URL}/api/products`,
                    {signal:controller.signal}
                );
                if(!response.ok){
                    throw new Error('Could not load products');
                }
                const data= await response.json();
                if(!controller.signal.aborted){
                    setProducts(data);
                }

            }
            catch(error){
if (!controller.signal.aborted){
    setError(error.message||'could not load products')
}
            }
            finally{
                if(!controller.signal.aborted){
                    setLoading(false);
                }
            }
        }
        loadProducts();
        return ()=>controller.abort();

    },[token,user?.is_admin]);
    async function handleDelete(product) {
        if(deletingId!==null) return;
        setDeleteError('');
        if(!token|| !user?.is_admin){
            setDeleteError('you must be logged in as an adminstartor.');
            return;

        }
       const confirmed = window.confirm(
  `Delete "${product.name}"?`
);
        if(!confirmed) return;
        setDeletingId(product.id);
        try{
           const response=await fetch(
            	`${BACKEND_URL}/api/products/${product.id}`,
            {
                method:'DELETE',
                headers:{
                    Accept:'application/json',
                    Authorization:`Bearer ${token}`,
                },
            }
           );
if(!response.ok){
    const data=await response.json();
    setDeleteError(data.message || 'could not delete the product');
    return;
}
setProducts((currentProducts)=>
currentProducts.filter((item)=>item.id !==product.id)
);

        }
        catch{
            setDeleteError(
                'Could not confirm deletion. Refresh to check the product list.'
            );

        }
        finally{
            setDeletingId(null);
        }
    }
   if(!token){
    return(
       <main>
        <h1>Manage Products</h1>
        <p>please login to continue.</p>
        <Link to="/login">Go to Login</Link>
       </main>
    );
   }
   if(!user){
    return(
        <main>

        
        <h1>Manage Products</h1>
        <p>Wait for your account details</p>
        </main>
    );

   }
   if(!user.is_admin){
    return(
        <main>
            <h1>Access denied</h1>
            <p>This page is available for adminstrator only.</p>
            <Link to="/products">Back to Products</Link>
        </main>
    );
   }
   return (
  <main className="admin-products-page">
    <Link className="back-link" to="/admin">
      <span aria-hidden="true">←</span> Back to Dashboard
    </Link>

    <header className="admin-page-heading">
      <div>
        <span className="collection-eyebrow">YOUR COLLECTION</span>
        <h1>Manage Products</h1>
        <p>Keep product details, prices, and stock up to date.</p>
      </div>

      <Link
        className="cart-checkout-link"
        to="/admin/products/create"
      >
        <span aria-hidden="true">+</span> Add New Product
      </Link>
    </header>

    {loading && <p role="status">Loading products...</p>}
    {error && <p role="alert">{error}</p>}
    {deleteError && <p role="alert">{deleteError}</p>}

    {!loading && !error && (
      <>
        <div className="collection-toolbar">
          <h2>Product inventory</h2>
          <span>
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </span>
        </div>

        {products.length === 0 ? (
          <section className="cart-empty">
            <h2>Your collection starts here.</h2>
            <p>Use Add New Product to create your first product.</p>
          </section>
        ) : (
          <div className="admin-product-rows">
            {products.map((product) => (
              <article className="admin-product-row" key={product.id}>
                <div className="admin-product-identity">
                  <span className="order-history-label">
                    PRODUCT #{product.id}
                  </span>
                  <h2>{product.name}</h2>
                </div>

                <dl className="admin-product-facts">
                  <div>
                    <dt>Price</dt>
                    <dd>${Number(product.price).toFixed(2)}</dd>
                  </div>

                  <div>
                    <dt>Stock</dt>
                    <dd>
                      <span
                        className={`stock-badge ${
                          product.stock > 0 ? 'in-stock' : 'out-of-stock'
                        }`}
                      >
                        {product.stock > 0
                          ? `${product.stock} available`
                          : 'Out of stock'}
                      </span>
                    </dd>
                  </div>
                </dl>

                <div className="admin-product-row-actions">
                  <Link
                    className="view-cart-link"
                    to={`/admin/products/${product.id}/edit`}
                    aria-label={`Edit ${product.name}`}
                  >
                    Edit
                  </Link>

                  <button
                    className="admin-delete-button"
                    type="button"
                    onClick={() => handleDelete(product)}
                    disabled={deletingId !== null}
                    aria-label={`Delete ${product.name}`}
                  >
                    {deletingId === product.id ? 'Deleting...' : 'Delete'}
                  </button>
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
export default AdminProducts;