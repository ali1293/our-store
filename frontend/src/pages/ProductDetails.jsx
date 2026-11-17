import { useParams } from "react-router-dom";
import { useState,useEffect } from "react";
import { Link } from "react-router-dom";
import { BACKEND_URL } from "../api.js";
function ProductDetails({ addToCart }) {
  const { id } = useParams();

  return (
    <ProductDetailsContent
      key={id}
      id={id}
      addToCart={addToCart}
    />
  );
}

function ProductDetailsContent({ id, addToCart }) {
    const[product,setProduct]=useState(null);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState('');
    useEffect(()=>{
        const controller=new AbortController();
        
        async function loadProduct() {
            try{
                const response=await fetch(
                    `${BACKEND_URL}/api/products/${id}`,
                    {
                        headers:{Accept:'application/json'},
                        signal:controller.signal,

                    }
                );
                if(!response.ok){
                    throw new Error(
                        response.status===404?'Product not found':
                        'could not load products.please try again'
                    );
                }
                const data=await response.json();
                if(!controller.signal.aborted){
                    setProduct(data);
                }

            }catch(error){
                if(!controller.signal.aborted){
                    setError(error.message||'could not load product');
                }

            }
            finally{
                if(!controller.signal.aborted){
                    setLoading(false);
                }
            }
        }
        loadProduct();
        return()=>controller.abort();
    },[id]
);
return (
  <main className="product-details-page">
    <Link className="back-link" to="/products">
      <span aria-hidden="true">←</span> Back to collection
    </Link>

    {loading && <p role="status">Loading product...</p>}
    {error && <p role="alert">{error}</p>}

    {!loading && !error && product && (
      <article className="product-detail-layout">
        <div className="product-detail-info">
          <span className="collection-eyebrow">EVERYDAY WEAR</span>
{product.image && (
  <img
    className="store-product-image"
  src={`${BACKEND_URL}/storage/${product.image}`}
    alt={product.name}
  />
)}
          <h1>{product.name}</h1>

          <p className="product-detail-description">
            {product.description}
          </p>
        </div>

        <section
          className="product-purchase-panel"
          aria-label="Price and purchase"
        >
          <span
            className={`stock-badge ${
              product.stock > 0 ? 'in-stock' : 'out-of-stock'
            }`}
          >
            {product.stock > 0 ? 'In stock' : 'Sold out'}
          </span>

          <p className="product-detail-price">
            ${Number(product.price).toFixed(2)}
          </p>

          <p className="product-stock-note">
            {product.stock > 0
              ? `${product.stock} available`
              : 'This product is currently unavailable.'}
          </p>

          <div className="product-purchase-actions">
            <button
              type="button"
              onClick={() => addToCart(product)}
              disabled={product.stock <= 0}
            >
              {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>

            <Link className="view-cart-link" to="/cart">
              View Cart <span aria-hidden="true">→</span>
            </Link>
          </div>

          <p className="product-purchase-note">
            Review quantities and your total in the cart before checkout.
          </p>
        </section>
      </article>
    )}
  </main>
);
}
export default ProductDetails;