/* Formato de números a la argentina (1.234,56) y lectura de inputs. */

export function num(n: number, d = 2): string {
  if (!isFinite(n)) return '—';
  return n.toLocaleString('es-AR', { minimumFractionDigits: d, maximumFractionDigits: d });
}

/** $1.234 — el signo va adelante del símbolo: −$1.234 */
export function money(n: number, d = 0): string {
  if (!isFinite(n)) return '—';
  const r = Math.abs(n) < 0.5 * Math.pow(10, -d) ? 0 : n; // evita el "−$0"
  return (r < 0 ? '−$' : '$') + num(Math.abs(r), d);
}

/** monto corto para los ejes de los gráficos: $250, $12,5k, $1,2M */
export function short(n: number): string {
  const a = Math.abs(n);
  const s = n < 0 ? '−$' : '$';
  if (a >= 1e6) return s + num(a / 1e6, a % 1e6 === 0 ? 0 : 1) + 'M';
  if (a >= 1e3) return s + num(a / 1e3, a % 1e3 === 0 ? 0 : 1) + 'k';
  return s + num(a, 0);
}

/** recibe una fracción (0,25) y devuelve "25,0%" */
export function pct(x: number, d = 1): string {
  if (!isFinite(x)) return '—';
  return num(x * 100, d) + '%';
}

/** valor numérico de un <input> o <select> */
export function val(e: Event): number {
  const v = +(e.target as HTMLInputElement).value;
  return isFinite(v) ? v : 0;
}

export function clamp(x: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, x));
}
