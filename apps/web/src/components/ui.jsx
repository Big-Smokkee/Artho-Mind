import { money } from "../utils.js";

export function Alert({ level, children }) {
  return <div className={`alert ${level}`}>{children}</div>;
}

export function Stat({ label, value }) {
  return (
    <div className="card stat">
      <div className="muted">{label}</div>
      <div className="big">{value}</div>
    </div>
  );
}

export function BudgetBar({ label, spent, target }) {
  const pct = target > 0 ? Math.min((spent / target) * 100, 100) : 0;
  const cls = spent >= target && target > 0 ? "red" : pct >= 80 ? "orange" : "green";
  return (
    <div className="budget">
      <div className="row between">
        <strong>{label}</strong>
        <span className="muted">{money(spent)} / {money(target)}</span>
      </div>
      <div className="bar"><div className={`fill ${cls}`} style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
