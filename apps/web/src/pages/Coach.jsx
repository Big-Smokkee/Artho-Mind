import { useState } from "react";
import { api } from "../api.js";
import { useLang } from "../lang.jsx";
import { Alert } from "../components/ui.jsx";

export default function Coach() {
  const { lang, t } = useLang();
  const [chat, setChat] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const ask = async (history) => {
    setBusy(true);
    setError("");
    try {
      const d = await api("/coach", { method: "POST", body: { history, lang } });
      setChat([...history, { role: "assistant", content: d.reply }]);
      setText("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const send = (e) => {
    e.preventDefault();
    if (text.trim() && !busy) ask([...chat, { role: "user", content: text.trim() }]);
  };

  return (
    <>
      <h2>{t("AI Coach")}</h2>
      {chat.map((m, i) => <div key={i} className={`msg ${m.role}`}>{m.content}</div>)}
      {busy && <p className="muted">{t("Thinking...")}</p>}
      {error && <Alert level="error">{error}</Alert>}
      {chat.length === 0 ? (
        <button className="btn" disabled={busy} onClick={() => ask([])}>{t("Start interview")}</button>
      ) : (
        <form className="row" onSubmit={send}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t("Type your answer")} />
          <button className="btn" disabled={busy}>{t("Send")}</button>
        </form>
      )}
    </>
  );
}
