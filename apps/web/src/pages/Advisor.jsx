import { useState } from "react";
import { api } from "../api.js";
import { Alert } from "../components/ui.jsx";
import { money } from "../utils.js";

const blank = () => ({ option: "", cost: "", need: 5, benefit: 5, urgency: 5 });

export default function Advisor() {
  const [rows, setRows] = useState([blank(), blank()]);
  const [result, setResult] = useState(null);
  const [chosen, setChosen] = useState("");
  const [msg, setMsg] = useState(null);

  const update = (i, k, v) => setRows(rows.map((r, idx) => (idx === i ? { ...r, [k]: v } : r)));

  const rank = async () => {
    setMsg(null);
    try {
      const options = rows
        .filter((r) => r.option.trim())
        .map((r) => ({ ...r, cost: Number(r.cost), need: Number(r.need), benefit: Number(r.benefit), urgency: Number(r.urgency) }));
      const d = await api("/advisor/rank", { method: "POST", body: { options } });
      setResult(d);
      setChosen(d.ranked[0].option);
    } catch (err) {
      setResult(null);
      setMsg({ level: "error", text: err.message });
    }
  };

  const teach = async () => {
    try {
      const d = await api("/advisor/feedback", { method: "POST", body: { ranked: result.ranked, chosen } });
      setResult({ ...result, weights: d.weights });
      setMsg({ level: "success", text: "Learned! The agent updated its weights from your choice." });
    } catch (err) {
      setMsg({ level: "error", text: err.message });
    }
  };

  return (
    <>
      <h2>Spend Advisor</h2>
      <p className="muted">
        Add the things you are thinking of spending on and rate each from 1 to 10. The utility agent ranks them for you.
      </p>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Option</th><th>Cost</th><th>Need</th><th>Benefit</th><th>Urgency</th><th /></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td><input value={r.option} onChange={(e) => update(i, "option", e.target.value)} placeholder="e.g. Python book" /></td>
                  <td><input type="number" min="0" value={r.cost} onChange={(e) => update(i, "cost", e.target.value)} /></td>
                  {["need", "benefit", "urgency"].map((k) => (
                    <td key={k}><input type="number" min="1" max="10" value={r[k]} onChange={(e) => update(i, k, e.target.value)} /></td>
                  ))}
                  <td><button className="btn small danger" onClick={() => setRows(rows.filter((_, idx) => idx !== i))}>✕</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="row">
          <button className="btn ghost" onClick={() => setRows([...rows, blank()])}>+ Add option</button>
          <button className="btn" onClick={rank}>Rank my options</button>
        </div>
      </div>

      {msg && <Alert level={msg.level}>{msg.text}</Alert>}

      {result && (
        <div className="card">
          <h3>Agent ranking</h3>
          <Alert level="success">Best choice: <strong>{result.ranked[0].option}</strong></Alert>
          <div className="table-wrap">
            <table>
              <thead><tr><th>#</th><th>Option</th><th className="right">Cost</th><th className="right">Budget pressure</th><th className="right">Score</th></tr></thead>
              <tbody>
                {result.ranked.map((o, i) => (
                  <tr key={o.option}>
                    <td>{i + 1}</td><td>{o.option}</td><td className="right">{money(o.cost)}</td>
                    <td className="right">{o.pressure}</td><td className="right"><strong>{o.score}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>Teach the agent</h3>
          <div className="row">
            <label>What did you actually choose?
              <select value={chosen} onChange={(e) => setChosen(e.target.value)}>
                {result.ranked.map((o) => <option key={o.option}>{o.option}</option>)}
              </select>
            </label>
            <button className="btn" onClick={teach}>Teach</button>
          </div>
          <p className="muted small-text">
            Learned weights: need {result.weights.need}, benefit {result.weights.benefit}, urgency {result.weights.urgency}, pressure {result.weights.pressure}
          </p>
        </div>
      )}
    </>
  );
}
