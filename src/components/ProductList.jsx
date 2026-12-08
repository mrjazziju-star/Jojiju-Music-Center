import { useEffect, useState } from "react";
import { fetchProducts } from "../lib/catalog.js";
import { formatPrice } from "../lib/format.js";

export default function ProductList({ onAdd }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <ul className="grid">
      {products.map((p) => (
        <li key={p.id} className="card">
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p className="price">{formatPrice(p.price)}</p>
          <button onClick={() => onAdd(p)}>Add to cart</button>
        </li>
      ))}
    </ul>
  );
}
