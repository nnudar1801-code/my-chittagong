import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <div>
      <h1>Welcome to My Chittagong</h1>
      <p>I have {items.length} favourite places.</p>
      <Link className="btn" to="/items">See all places</Link>
    </div>
  );
}