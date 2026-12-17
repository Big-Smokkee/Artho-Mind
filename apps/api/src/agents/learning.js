// LEARNING AGENT: if the user picks something other than the agent's top choice,
// move the weights toward the factors that made the user's choice better.
export function learn(weights, top, chosen, lr = 0.1) {
  const w = { ...weights };
  for (const f of ["need", "benefit", "urgency"]) {
    w[f] += (lr * (chosen[f] - top[f])) / 10;
  }
  w.pressure += (lr * (top.pressure - chosen.pressure)) / 10;
  for (const k of Object.keys(w)) w[k] = Math.max(w[k], 0.02);
  const total = Object.values(w).reduce((a, b) => a + b, 0);
  const out = {};
  for (const k of Object.keys(w)) out[k] = +(w[k] / total).toFixed(3);
  return out;
}
