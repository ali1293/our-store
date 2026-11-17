import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BACKEND_URL } from "../api";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
   fetch(`${BACKEND_URL}/api/products`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Could not load products.');
        }

        return response.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.error(error);
        setError('Could not load products. Please try again later.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
return(
  <main className='products-page'>
    <header className='collection-header'>
      <span className='collection-eyebrow'>THE EVERYDAY COLLECION</span>
      <h1>Find your everyday favorites</h1>
      <p>
         Explore clothing for relaxed days, busy mornings,
        and everything in between.
      </p>

    </header>
        {loading && <p role="status">Loading products...</p>}
    {error && <p role="alert">{error}</p>}
    {!loading && !error &&(
      <>
       <div className="collection-toolbar">
          <h2>Shop the collection</h2>
           <span>
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </span>
           </div>
            {products.length === 0 ? (
          <p>No products available.</p>
        ): (
          <div className="products-grid">
            {products.map((product) => (
              <article className="store-product-card" key={product.id}>
                {product.image && (
  <img
    className="store-product-image"
    src={`http://127.0.0.1:8000/storage/${product.image}`}
    alt={product.name}
    loading="lazy"
  />
)}
                <div className="product-card-top">
                  <span className="product-category">EVERYDAY WEAR</span>
                                    <span
                    className={`stock-badge ${
                      product.stock > 0 ? 'in-stock' : 'out-of-stock'
                    }`}
                  >
                    {product.stock > 0 ? 'In stock' : 'Sold out'}
                  </span>
                </div>

                <h2>
                  <Link to={`/products/${product.id}`}>
                    {product.name}
                  </Link>
                </h2>

                <p className="product-description">
                  {product.description}
                </p>

                <div className="product-card-bottom">
                  <span className="product-price">
                    ${Number(product.price).toFixed(2)}
                  </span>

                  <Link
                    className="product-details-link"
                    to={`/products/${product.id}`}
                  >
                    View Details <span aria-hidden="true">↗</span>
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

export default Products;