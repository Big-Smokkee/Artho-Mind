// UTILITY-BASED AGENT (main): scores and ranks spending options.
// score = need*w1 + benefit*w2 + urgency*w3 - pressure*w4   (all factors on a 1-10 scale)
export function rankOptions(options, weights, moneyLeft) {
  return options
    .map((o) => {
      const pressure = Math.min(10, (o.cost / Math.max(moneyLeft, 1)) * 10);
      const score =
        o.need * weights.need +
        o.benefit * weights.benefit +
        o.urgency * weights.urgency -
        pressure * weights.pressure;
      return { ...o, pressure: +pressure.toFixed(2), score: +score.toFixed(2) };
    })
    .sort((a, b) => b.score - a.score);
}
