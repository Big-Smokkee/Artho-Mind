import { createContext, useContext, useState } from "react";

const LangContext = createContext(null);
export const useLang = () => useContext(LangContext);

const bn = {
  Dashboard: "ড্যাশবোর্ড", Expenses: "খরচ", "Spend Advisor": "খরচের পরামর্শ", "Savings & Loans": "সঞ্চয় ও ঋণ",
  Invest: "বিনিয়োগ", Profile: "প্রোফাইল", "AI Coach": "এআই কোচ", Logout: "লগআউট", Send: "পাঠান",
  "Start interview": "আলাপ শুরু করুন", "Type your answer": "আপনার উত্তর লিখুন", "Thinking...": "ভাবছি...",
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");
  const toggle = () => {
    const next = lang === "en" ? "bn" : "en";
    localStorage.setItem("lang", next);
    setLang(next);
  };
  const t = (s) => (lang === "bn" && bn[s]) || s;
  return <LangContext.Provider value={{ lang, toggle, t }}>{children}</LangContext.Provider>;
}
