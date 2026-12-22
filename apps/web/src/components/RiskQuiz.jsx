import { useEffect, useState } from "react";
import { api } from "../api.js";
import { Alert } from "./ui.jsx";

export default function RiskQuiz({ onDone }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/risk/questions")
      .then((d) => {
        setQuestions(d.questions);
        setAnswers(Array(d.questions.length).fill(null));
      })
      .catch((e) => setError(e.message));
  }, []);

  const pick = (qi, oi) => setAnswers(answers.map((a, i) => (i === qi ? oi : a)));
  const complete = answers.length > 0 && answers.every((a) => a !== null);

  const submit = async () => {
    setError("");
    try {
      const d = await api("/risk/submit", { method: "POST", body: { answers } });
      setResult(d);
      onDone(d.user);
    } catch (err) {
      setError(err.message);
    }
  };

  if (result) {
    return (
      <div className="card">
        <h3>Your risk level: {result.level}</h3>
        <Alert level="success">Saved to your profile. Score: {result.score} / {result.max}</Alert>
        {result.note && <Alert level="warning">{result.note}</Alert>}
        <p className="muted small-text">Check the Invest page to see suggestions for this level.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Risk quiz</h3>
      {error && <Alert level="error">{error}</Alert>}
      {questions.map((q, qi) => (
        <div key={q.id} className="q">
          <strong>{qi + 1}. {q.text}</strong>
          {q.options.map((label, oi) => (
            <label key={label} className={`opt ${answers[qi] === oi ? "on" : ""}`}>
              <input type="radio" name={q.id} checked={answers[qi] === oi} onChange={() => pick(qi, oi)} />
              {label}
            </label>
          ))}
        </div>
      ))}
      <button className="btn" disabled={!complete} onClick={submit}>See my risk level</button>
    </div>
  );
}
