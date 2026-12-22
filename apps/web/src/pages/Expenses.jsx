import { useEffect, useState } from "react";
import { api } from "../api.js";
import { Alert } from "../components/ui.jsx";
import { dateStr, money, today } from "../utils.js";

export default function Expenses() {
  const [cats, setCats] = useState([]);
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ date: today(), amount: "", category: "Food", note: "" });
  const [msg, setMsg] = useState(null);

  const load = () => api("/expenses").then((d) => setList(d.expenses));
  useEffect(() => {
    api("/expenses/categories").then((d) => setCats(Object.keys(d.categories)));
    load();
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      await api("/expenses", { method: "POST", body: { ...form, amount: Number(form.amount) } });
      setForm({ ...form, amount: "", note: "" });
      setMsg({ level: "success", text: "Expense saved." });
      load();
    } catch (err) {
      setMsg({ level: "error", text: err.message });
    }
  };

  const remove = async (id) => {
    await api(`/expenses/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <>
      <h2>Expenses</h2>
      <form className="card form" onSubmit={submit}>
        {msg && <Alert level={msg.level}>{msg.text}</Alert>}
        <div className="grid2">
          <label>Date<input type="date" value={form.date} onChange={set("date")} required /></label>
          <label>Amount<input type="number" min="1" value={form.amount} onChange={set("amount")} required /></label>
          <label>Category
            <select value={form.category} onChange={set("category")}>
              {cats.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label>Note<input value={form.note} onChange={set("note")} placeholder="optional" /></label>
        </div>
        <button className="btn">Save expense</button>
      </form>

      <div className="card">
        <h3>Recent expenses</h3>
        {list.length === 0 ? <p className="muted">Nothing yet.</p> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Category</th><th>Note</th><th className="right">Amount</th><th /></tr></thead>
              <tbody>
                {list.map((e) => (
                  <tr key={e._id}>
                    <td>{dateStr(e.date)}</td><td>{e.category}</td><td>{e.note}</td>
                    <td className="right">{money(e.amount)}</td>
                    <td className="right"><button className="btn small danger" onClick={() => remove(e._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
