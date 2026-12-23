import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth.jsx";
import Layout from "./components/Layout.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Expenses from "./pages/Expenses.jsx";
import Advisor from "./pages/Advisor.jsx";
import Goals from "./pages/Goals.jsx";
import Invest from "./pages/Invest.jsx";
import Coach from "./pages/Coach.jsx";
import Profile from "./pages/Profile.jsx";

function Protected() {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Loading...</p>;
  return user ? <Layout /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Protected />}>
        <Route index element={<Dashboard />} />
        <Route path="expenses" element={<Expenses />} />
        <Route path="advisor" element={<Advisor />} />
        <Route path="goals" element={<Goals />} />
        <Route path="invest" element={<Invest />} />
        <Route path="coach" element={<Coach />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
