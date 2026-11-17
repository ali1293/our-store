import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BACKEND_URL } from "../api.js";

function EditProduct({ token, user }) {
  const { id } = useParams();

  return (
    <EditProductContent
      key={`${id}:${token ?? "guest"}:${Boolean(user?.is_admin)}`}
      id={id}
      token={token}
      user={user}
    />
  );
}

function EditProductContent({ id, token, user }) {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [saveError, setSaveError] = useState("");
  const [image,setImage]=useState(null);


  useEffect(() => {
    if (!token || !user?.is_admin) return;

    const controller = new AbortController();



    async function loadProduct() {
      try {
        const response = await fetch(
         `${BACKEND_URL}/api/products/${id}`,
          {
            headers: {
              Accept: "application/json",
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Product not found."
              : "Could not load this product."
          );
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setName(data.name ?? "");
          setDescription(data.description ?? "");
          setPrice(data.price ?? "");
          setStock(data.stock ?? "");
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message || "Could not load this product.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => controller.abort();
  }, [id, token, user?.is_admin]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving || loading || error) return;

    setSaveError("");
    setSuccess("");

    if (!token || !user?.is_admin) {
      setSaveError("You must be logged in as an administrator.");
      return;
    }
    if(image && image.size >2 *1024*1024){
      setSaveError('The image must be 2 MB or smaller.');
      return;
    }
    const form=event.currentTarget;
    const formData=new FormData();
      formData.append("_method", "PUT");
  formData.append("name", name);
  formData.append("description", description);
  formData.append("price", price);
  formData.append("stock", stock);
   if (image) {
    formData.append("image", image);
  }

    setSaving(true);

    try {
      const response = await fetch(
        `${BACKEND_URL}/api/products/${id}`,

        {
          method: "POST",
          headers: {
           
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setSaveError(data.message || "Could not update the product.");
        return;
      }
form.elements.namedItem("image").value = "";
setImage(null);
      setSuccess("Product updated successfully.");
    } catch {
      setSaveError(
        "Could not confirm the update. Refresh to check the saved values."
      );
    } finally {
      setSaving(false);
    }
  }

  if (!token) {
    return (
      <main>
        <h1>Edit Product</h1>
        <p>Please log in to continue.</p>
        <Link to="/login">Go to Login</Link>
      </main>
    );
  }

  if (!user) {
    return (
      <main>
        <h1>Edit Product</h1>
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
    <main className="product-form-page">
      <Link className="back-link" to="/admin/products">
        <span aria-hidden="true">←</span>
        Back to Manage Products
      </Link>

      <header className="cart-heading">
        <span className="collection-eyebrow">YOUR COLLECTION</span>
        <h1>Edit Product</h1>
        <p>Update the details, price, and stock for product #{id}.</p>
      </header>

      {loading && <p role="status">Loading product...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <section
          className="product-form-panel"
          aria-labelledby="product-form-title"
        >
          <div className="product-form-heading">
            <h2 id="product-form-title">Product details</h2>
            <p>Review your changes before saving.</p>
          </div>

          {success && <p role="status">{success}</p>}
          {saveError && <p role="alert">{saveError}</p>}

          <form className="product-editor-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="name">Product name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
            <div className="auth-field">
  <label htmlFor="image">Replace product image (optional)</label>
  <input
    id="image"
    name="image"
    type="file"
    accept="image/jpeg,image/png,image/webp"
    onChange={(event) => setImage(event.target.files?.[0] ?? null)}
    disabled={saving}
  />
  <p>JPG, PNG, or WebP, up to 2 MB. Leave empty to keep the current photo.</p>
</div>

            <div className="auth-field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                required
              />
            </div>

            <div className="product-editor-columns">
              <div className="auth-field">
                <label htmlFor="price">Price ($)</label>
                <input
                  type="number"
                  id="price"
                  name="price"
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

              <button type="submit" disabled={saving}>
                {saving ? "Saving changes..." : "Save Changes"}
              </button>
            </div>
          </form>
        </section>
      )}
    </main>
  );
}

export default EditProduct;