import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';

import Products from './pages/Products';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Register from './pages/Register';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import CreateProduct from './pages/CreateProduct';
import EditProduct from './pages/EditProduct';
import AdminOrders from './pages/AdminOrders';
import AdminOrderDetails from './pages/AdminOrderDetails';
import { BACKEND_URL } from "./api.js";

function App() {
  const [token, setToken] = useState(
    () => sessionStorage.getItem('token')
  );

 const [account, setAccount] = useState(null);

const user =
  token && account?.token === token ? account.user : null;

  useEffect(() => {
  if (!token) return;

  const controller = new AbortController();

  async function loadUser() {
    try {
      const response = await fetch(
        `${BACKEND_URL}/api/user`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        }
      );

      if (controller.signal.aborted) return;

      if (response.status === 401) {
        sessionStorage.removeItem('token');
        setToken(null);
        setAccount(null);
        return;
      }

      if (!response.ok) {
        throw new Error('Could not load account details.');
      }

      const data = await response.json();

      if (!controller.signal.aborted) {
        setAccount({
          token,
          user: data,
        });
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        console.error(error);
      }
    }
  }

  loadUser();

  return () => controller.abort();
}, [token]);

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = JSON.parse(
        sessionStorage.getItem('cart')
      );

      return Array.isArray(savedCart) ? savedCart : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Could not save the cart.', error);
    }
  }, [cart]);

  function addToCart(product) {
    if (product.stock <= 0) return;

    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + 1,
                  product.stock
                ),
              }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
  }

  function clearCart() {
    setCart([]);
  }

  function updateQuantity(productId, quantity) {
    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: Math.min(newQuantity, item.stock),
            }
          : item
      )
    );
  }

  return (
    <>
    <Navbar
  token={token}
  user={user}
  onLogout={() => {
    setToken(null);
    setAccount(null);
  }}
/>

      <Routes>
        <Route path="/" element={<Products />} />

        <Route path="/products" element={<Products />} />

        <Route
          path="/products/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />

        <Route
          path="/login"
          element={<Login onLogin={setToken} />}
        />

        <Route path="/register" element={<Register />} />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
              updateQuantity={updateQuantity}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              token={token}
              clearCart={clearCart}
            />
          }
        />

        <Route
          path="/orders"
          element={<Orders token={token} />}
        />

        <Route
          path="/orders/:id"
          element={<OrderDetails token={token} />}
        />
        <Route path='/admin' element={<AdminDashboard token={token} user ={user}/>}
        />
        <Route path='/admin/products' element={<AdminProducts token={token} user={user}/>}
        />
        <Route path='/admin/products/create' element={<CreateProduct token={token} user={user}/>} />
<Route
  path="/admin/products/:id/edit"
  element={<EditProduct token={token} user={user} />}
/>
<Route
  path="/admin/orders"
  element={<AdminOrders token={token} user={user} />}
/>
<Route path='/admin/orders/:id' element={<AdminOrderDetails token={token} user={user}/>}/>

       
      </Routes>

    </>
  );
}

export default App;