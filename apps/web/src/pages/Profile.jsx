import { useState } from "react";
import { api } from "../api.js";
import { useAuth } from "../auth.jsx";
import { Alert } from "../components/ui.jsx";
import RiskQuiz from "../components/RiskQuiz.jsx";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    income: user.income || "",
    currentSavings: user.currentSavings || "",
    risk: user.risk || "Low",
  });
  const [msg, setMsg] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const quizDone = (u) => {
    setUser({ ...user, ...u });
    setForm((f) => ({ ...f, risk: u.risk }));
  };

  const save = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const d = await api("/profile", {
        method: "PUT",
        body: { income: Number(form.income || 0), currentSavings: Number(form.currentSavings || 0), risk: form.risk },
      });
      setUser({ ...user, ...d.user });
      setMsg({ level: "success", text: "Profile saved." });
    } catch (err) {
      setMsg({ level: "error", text: err.message });
    }
  };

  return (
    <>
      <h2>Profile</h2>
      <form className="card form" onSubmit={save}>
        {msg && <Alert level={msg.level}>{msg.text}</Alert>}
        <label>Monthly income<input type="number" min="0" value={form.income} onChange={set("income")} /></label>
        <label>Current savings<input type="number" min="0" value={form.currentSavings} onChange={set("currentSavings")} /></label>
        <label>Risk comfort
          <select value={form.risk} onChange={set("risk")}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </label>
        <button type="button" className="link" onClick={() => setShowQuiz(true)}>
          Not sure? Take the 1-minute risk quiz
        </button>
        <button className="btn">Save profile</button>
      </form>

      {showQuiz && <RiskQuiz onDone={quizDone} />}
    </>
  );
}
