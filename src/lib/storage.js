export const getLS = (k, fallback) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback } catch { return fallback } }
export const setLS = (k, v) => { localStorage.setItem(k, JSON.stringify(v)) }
