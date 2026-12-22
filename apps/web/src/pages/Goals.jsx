import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { Alert, Stat } from "../components/ui.jsx";
import { money } from "../utils.js";

export default function Goals() {
  const [data, setData] = useState(null);
  const [loans, setLoans] = useState([]);
  const [form, setForm] = useState({ name: "", remaining: "", emi: "", rate: "" });
  const [error, setError] = useState("");

  const load = () => {
    api("/dashboard").then(setData);
    api("/loans").then((d) => setLoans(d.loans));
  };
  useEffect(load, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const addLoan = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api("/loans", {
        method: "POST",
        body: { name: form.name, remaining: Number(form.remaining), emi: Number(form.emi), rate: Number(form.rate || 0) },
      });
      setForm({ name: "", remaining: "", emi: "", rate: "" });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const removeLoan = async (id) => {
    await api(`/loans/${id}`, { method: "DELETE" });
    load();
  };

  if (!data) return <p className="center">Loading...</p>;
  const { plan } = data;

  return (
    <>
      <h2>Savings & Loans</h2>

      {data.income <= 0 ? (
        <Alert level="info">Set your income in <Link to="/profile">Profile</Link> to see your plan.</Alert>
      ) : (
        <>
          <h3>Suggested monthly plan</h3>
          <div className="grid3">
            <Stat label="Needs (incl. loans)" value={money(plan.needs)} />
            <Stat label="Wants" value={money(plan.wants)} />
            <Stat label="Save" value={money(plan.save)} />
          </div>
          {plan.heavyLoan && <Alert level="warning">Your loan instalments are high, so the agent lowered Wants and Savings to protect repayments.</Alert>}
          {plan.living < 0 && <Alert level="error">After loan instalments you have no money left for living costs. Talk to your lender about a longer period.</Alert>}
        </>
      )}

      <div className="card">
        <h3>Loan repayment plan</h3>
        {data.loanPlan.length === 0 ? <p className="muted">No loans added.</p> : (
          <>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Loan</th><th>Interest %</th><th className="right">Remaining</th><th className="right">Instalment</th><th className="right">Extra</th><th className="right">Months</th><th className="right">With extra</th></tr></thead>
                <tbody>
                  {data.loanPlan.map((l) => (
                    <tr key={l.name}>
                      <td>{l.name}</td><td>{l.rate}</td><td className="right">{money(l.remaining)}</td>
                      <td className="right">{money(l.emi)}</td><td className="right">{money(l.extra)}</td>
                      <td className="right">{l.monthsNormal ?? "-"}</td><td className="right"><strong>{l.monthsWithExtra ?? "-"}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted small-text">Strategy: highest interest loan first, using 30% of your savings budget as extra payment. Months are approximate (interest not included).</p>
          </>
        )}
      </div>

      <form className="card form" onSubmit={addLoan}>
        <h3>Add a loan</h3>
        {error && <Alert level="error">{error}</Alert>}
        <div className="grid2">
          <label>Name<input value={form.name} onChange={set("name")} required /></label>
          <label>Remaining amount<input type="number" min="1" value={form.remaining} onChange={set("remaining")} required /></label>
          <label>Monthly instalment<input type="number" min="0" value={form.emi} onChange={set("emi")} required /></label>
          <label>Yearly interest %<input type="number" min="0" step="0.5" value={form.rate} onChange={set("rate")} /></label>
        </div>
        <button className="btn">Add loan</button>
      </form>

      {loans.length > 0 && (
        <div className="card">
          <h3>Your loans</h3>
          {loans.map((l) => (
            <div key={l._id} className="row between line">
              <span>{l.name}: {money(l.remaining)} left</span>
              <button className="btn small danger" onClick={() => removeLoan(l._id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
