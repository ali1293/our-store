import { useState } from "react";
import { Link } from "react-router-dom";
import { BACKEND_URL } from "../api.js";
function CreateProduct({token,user}){
    const [name,setName]=useState('');
    const [description,setDescription]=useState('');
    const [price,setPrice]=useState('');
    const [stock,setStock]=useState('');
    const [image,setImage]=useState(null);
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState('');
    const [success,setSuccess]=useState('');


  async function handleSubmit(event) {
    event.preventDefault();
    if(loading) return;
    const form=event.currentTarget;
    setError('');
    setSuccess('');
    if(!token || !user?.is_admin){
        setError('You must be logged in as adminstrator');
        return;

    }
if(image && image.size> 2*1024*1024){
setError('The image must be 2 MB or smaller');
return;

}
const formData=new FormData();
formData.append('name',name);
formData.append('description',description);
  formData.append('price', price);
  formData.append('stock', stock);
  if(image){
    formData.append('image',image);
  
}
setLoading(true);
 try {
    const response = await fetch(
      `${BACKEND_URL}/api/products`,
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );
const data=await response.json();
if(!response.ok){
    const ValidationMessage=Object.values(data.errors??{})
    .flat()
    .join(' ');
    setError(
        ValidationMessage || data.message || 'could not  create the product'
    );
    return;

}
 setSuccess('Product created successfully.');
    setName('');
    setDescription('');
    setPrice('');
    setStock('');
    setImage(null);
    form.reset();
}
catch {
    setError(
      'Could not confirm product creation. Check Manage Products before trying again.'
    );
  } finally {
    setLoading(false);
  }
}
    if(!token){
        return(
            <main>
                <h1>Add new Product</h1>
                <p>please login to continue.</p>
                <Link to='/login'>Go to Login</Link>
            </main>
        );
    }
    if(!user){
        return(
            <main>
                <h1>Add new Product</h1>
                <p>waiting  for your account details...</p>
            </main>
        );
    }
    if(!user.is_admin){
        return(
            <main>
                <h1>Access Denied </h1>
                <p>This page is available for adminstrator only.</p>
                <Link to='/products'>Back to products</Link>
            </main>
        );
    }
  return (
  <main className="product-form-page">
    <Link className="back-link" to="/admin/products">
      <span aria-hidden="true">←</span>
      Back to Manage Products
    </Link>

    <header className="cart-heading">
      <span className="collection-eyebrow">GROW YOUR COLLECTION</span>
      <h1>Add New Product</h1>
      <p>Create a new piece for your store.</p>
    </header>

    <section className="product-form-panel" aria-labelledby="product-form-title">
      <div className="product-form-heading">
        <h2 id="product-form-title">Product details</h2>
        <p>Add a name, description, price, and available stock.</p>
      </div>

      {error && <p role="alert">{error}</p>}
      {success && <p role="status">{success}</p>}

      <form className="product-editor-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="name">Product name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="e.g. Everyday cotton T-shirt"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe the product, its material, and its fit."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />
        </div>
<div className="auth-field">
  <label htmlFor="image">Product image (optional)</label>

  <input
    id="image"
    name="image"
    type="file"
    accept="image/jpeg,image/png,image/webp"
    onChange={(event) =>
      setImage(event.target.files?.[0] ?? null)
    }
    aria-describedby="image-help"
  />

  <p id="image-help" className="auth-field-help">
    JPG, PNG, or WebP. Maximum size: 2 MB.
  </p>
</div>
        <div className="product-editor-columns">
          <div className="auth-field">
            <label htmlFor="price">Price ($)</label>
            <input
              type="number"
              id="price"
              name="price"
              placeholder="0.00"
              min="0"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="stock">Stock quantity</label>
            <input
              type="number"
              id="stock"
              name="stock"
              placeholder="0"
              min="0"
              step="1"
              value={stock}
              onChange={(event) => setStock(event.target.value)}
              required
            />
          </div>
        </div>

        <div className="product-editor-actions">
          <Link className="view-cart-link" to="/admin/products">
            Cancel
          </Link>

          <button type="submit" disabled={loading}>
            {loading ? 'Saving product...' : 'Add Product'}
          </button>
        </div>
      </form>
    </section>
  </main>
);

}
export default CreateProduct;