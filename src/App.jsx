import { useState } from "react";
import Header from "./components/Header.jsx";
import ProductList from "./components/ProductList.jsx";
import ClassList from "./components/ClassList.jsx";
import Cart from "./components/Cart.jsx";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart((items) => {
      const existing = items.find((i) => i.id === product.id);
      if (existing) {
        return items.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((items) => items.filter((i) => i.id !== id));
  }

  return (
    <div className="page">
      <Header cartCount={cart.reduce((n, i) => n + i.quantity, 0)} />
      <main>
        <section id="classes">
          <h2>Music Classes</h2>
          <ClassList />
        </section>
        <section id="shop">
          <h2>Shop</h2>
          <ProductList onAdd={addToCart} />
        </section>
        <section id="cart">
          <h2>Your Cart</h2>
          <Cart items={cart} onRemove={removeFromCart} />
        </section>
      </main>
    </div>
  );
}
