export const money = (n) => Math.round(Number(n) || 0).toLocaleString();
export const dateStr = (d) => new Date(d).toISOString().slice(0, 10);
export const today = () => new Date().toISOString().slice(0, 10);
