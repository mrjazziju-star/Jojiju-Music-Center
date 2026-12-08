import { useEffect, useState } from "react";
import { fetchClasses } from "../lib/catalog.js";
import { formatPrice } from "../lib/format.js";

export default function ClassList() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    fetchClasses().then(setClasses);
  }, []);

  return (
    <ul className="grid">
      {classes.map((c) => (
        <li key={c.id} className="card">
          <h3>{c.name}</h3>
          <p>{c.description}</p>
          <p className="price">{formatPrice(c.pricePerMonth)} / month</p>
        </li>
      ))}
    </ul>
  );
}
