import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">EngageCam</h2>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/usage">How To Use</NavLink>
        <NavLink to="/action">Analyze</NavLink>
      </div>
    </nav>
  );
}
