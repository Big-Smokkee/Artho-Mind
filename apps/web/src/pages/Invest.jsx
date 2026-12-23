import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { Alert } from "../components/ui.jsx";

export default function Invest() {
  const [all, setAll] = useState([]);
  const [picked, setPicked] = useState([]);
  const [advice, setAdvice] = useState(null);

  useEffect(() => {
    api("/invest/options").then((d) => setAll(d.options));
  }, []);

  useEffect(() => {
    api(`/invest?interests=${encodeURIComponent(picked.join(","))}`).then(setAdvice);
  }, [picked]);

  const toggle = (name) =>
    setPicked(picked.includes(name) ? picked.filter((p) => p !== name) : [...picked, name]);

  return (
    <>
      <h2>Invest</h2>
      <p className="muted small-text">Not sure about your risk level? <Link to="/profile">Take the risk quiz</Link>.</p>
      <div className="card">
        <h3>What interests you?</h3>
        <div className="chips">
          {all.map((name) => (
            <button key={name} className={`chip ${picked.includes(name) ? "on" : ""}`} onClick={() => toggle(name)}>{name}</button>
          ))}
        </div>
        <p className="muted small-text">Select none to see everything.</p>
      </div>

      {advice && (
        <>
          <h3>Steps before investing</h3>
          {advice.steps.map((s, i) => <Alert key={i} level={s.level}>{s.message}</Alert>)}

          <h3>Suggestions for you</h3>
          {advice.options.map((o) => (
            <div key={o.name} className="card option">
              <div className="row between">
                <strong>{o.name}</strong>
                <span className={`tag ${o.fits ? "ok" : "warn"}`}>{o.fits ? "Fits your risk level" : "Above your risk comfort"}</span>
              </div>
              <p className="muted">{o.note}</p>
            </div>
          ))}
          <p className="muted small-text">{advice.disclaimer}</p>
        </>
      )}
    </>
  );
}
