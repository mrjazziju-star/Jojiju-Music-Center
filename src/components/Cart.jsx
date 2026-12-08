import { cartTotal, formatPrice } from "../lib/format.js";
import { startPayment } from "../lib/payments.js";

export default function Cart({ items, onRemove }) {
  if (items.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  const total = cartTotal(items);

  return (
    <div>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            {i.name} x {i.quantity} : {formatPrice(i.price * i.quantity)}{" "}
            <button onClick={() => onRemove(i.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="price">Total: {formatPrice(total)}</p>
      <button onClick={() => startPayment("esewa", total)}>Pay with eSewa</button>{" "}
      <button onClick={() => startPayment("khalti", total)}>Pay with Khalti</button>
    </div>
  );
}
