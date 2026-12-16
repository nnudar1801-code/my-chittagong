import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

export default function Items() {
  const [search, setSearch] = useState("");

  const visible = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Places</h1>
      <input
        type="search"
        placeholder="Search places..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p className="muted">Showing {visible.length} of {items.length}</p>

      {visible.length === 0 ? (
        <p className="empty">Nothing found.</p>
      ) : (
        <div className="grid">
          {visible.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}