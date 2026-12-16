import { useParams, useNavigate } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div>
        <p className="empty">No place has that id.</p>
        <button className="btn" onClick={() => navigate("/items")}>
          Back to the list
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>{item.name}</h1>
      <div className="card">
        <p>Category: {item.category}</p>
        <p>Best time: {item.bestTime}</p>
        <p>Visit for: {item.visitFor}</p>
      </div>
      <button className="btn" onClick={() => navigate("/items")}>
        Back to the list
      </button>
    </div>
  );
}