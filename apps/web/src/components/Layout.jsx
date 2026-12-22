import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth.jsx";

const links = [
  ["/", "Dashboard"],
  ["/expenses", "Expenses"],
  ["/advisor", "Spend Advisor"],
  ["/goals", "Savings & Loans"],
  ["/invest", "Invest"],
  ["/profile", "Profile"],
];

export default function Layout() {
  const { user, logout } = useAuth();
  return (
    <>
      <header className="topbar">
        <div className="brand">💰 ArthoMind</div>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="user">
          <span>{user.name}</span>
          <button className="btn small ghost" onClick={logout}>Logout</button>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
