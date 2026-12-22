import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth.jsx";
import { useLang } from "../lang.jsx";

const links = [
  ["/", "Dashboard"],
  ["/expenses", "Expenses"],
  ["/advisor", "Spend Advisor"],
  ["/goals", "Savings & Loans"],
  ["/invest", "Invest"],
  ["/coach", "AI Coach"],
  ["/profile", "Profile"],
];

export default function Layout() {
  const { user, logout } = useAuth();
  const { lang, toggle, t } = useLang();
  return (
    <>
      <header className="topbar">
        <div className="brand">💰 ArthoMind</div>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
              {t(label)}
            </NavLink>
          ))}
        </nav>
        <div className="user">
          <span>{user.name}</span>
          <button className="btn small ghost" onClick={toggle}>{lang === "en" ? "বাংলা" : "English"}</button>
          <button className="btn small ghost" onClick={logout}>{t("Logout")}</button>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
