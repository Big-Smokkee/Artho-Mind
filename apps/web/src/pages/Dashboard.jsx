import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { Alert, BudgetBar, Stat } from "../components/ui.jsx";
import { dateStr, money } from "../utils.js";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/dashboard").then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <Alert level="error">{error}</Alert>;
  if (!data) return <p className="center">Loading...</p>;

  return (
    <>
      <h2>Dashboard</h2>
      {data.income <= 0 && (
        <Alert level="info">Start by setting your income in <Link to="/profile">Profile</Link>.</Alert>
      )}

      <div className="grid3">
        <Stat label="Monthly income" value={money(data.income)} />
        <Stat label="Spent this month" value={money(data.total)} />
        <Stat label="Money left" value={money(data.moneyLeft)} />
      </div>

      <h3>Agent alerts</h3>
      {data.alerts.map((a, i) => <Alert key={i} level={a.level}>{a.message}</Alert>)}
      {data.pattern && <Alert level="info">Pattern learned: {data.pattern}</Alert>}

      {data.income > 0 && (
        <div className="card">
          <h3>Budget usage</h3>
          <BudgetBar label="Needs" spent={data.spent.Needs} target={data.plan.needs} />
          <BudgetBar label="Wants" spent={data.spent.Wants} target={data.plan.wants} />
          <BudgetBar label="Savings" spent={data.spent.Savings} target={data.plan.save} />
        </div>
      )}

      <div className="card">
        <h3>This month's expenses</h3>
        {data.expenses.length === 0 ? (
          <p className="muted">No expenses yet. Add one from the Expenses page.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Category</th><th>Type</th><th>Note</th><th className="right">Amount</th></tr></thead>
              <tbody>
                {data.expenses.map((e) => (
                  <tr key={e._id}>
                    <td>{dateStr(e.date)}</td><td>{e.category}</td><td>{e.type}</td><td>{e.note}</td>
                    <td className="right">{money(e.amount)}</td>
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
