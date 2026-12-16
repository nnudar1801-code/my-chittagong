import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <nav className="navbar">
        <span className="brand">My Chittagong</span>
        <div className="links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/items">Places</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>
      </nav>
      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}