import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { num, val } from './fmt';

/*
 * Los cuatro sistemas de devolución de préstamos lado a lado, con la misma
 * escala: cada barra es una cuota partida en amortización (capital) e interés.
 * Es el "gráfico" que piden los parciales.
 */

type Kind = 'frances' | 'aleman' | 'bullet' | 'directo';

interface Row {
  t: number;
  a: number;
  i: number;
}

const NAMES: Record<Kind, { name: string; rule: string }> = {
  frances: { name: 'Francés', rule: 'Cuota constante; el interés baja y la amortización sube' },
  aleman: { name: 'Alemán', rule: 'Amortización constante; interés sobre saldo; cuota decreciente' },
  bullet: { name: 'Bullet', rule: 'Solo interés; todo el capital en la última cuota' },
  directo: { name: 'Directo', rule: 'Amortización e interés constantes, sobre la deuda original' },
};

const W = 240;
const H = 150;
const PAD = 8;
const BASE = 128;

function schedule(kind: Kind, p: number, r: number, n: number): Row[] {
  const rows: Row[] = [];
  let saldo = p;
  const cuotaFr = r === 0 ? p / n : (p * r) / (1 - Math.pow(1 + r, -n));
  for (let t = 1; t <= n; t++) {
    let i = 0;
    let a = 0;
    if (kind === 'frances') {
      i = saldo * r;
      a = cuotaFr - i;
    } else if (kind === 'aleman') {
      i = saldo * r;
      a = p / n;
    } else if (kind === 'bullet') {
      i = p * r;
      a = t === n ? p : 0;
    } else {
      i = p * r;
      a = p / n;
    }
    saldo -= a;
    rows.push({ t, a, i });
  }
  return rows;
}

@Component({
  selector: 'app-loanshapes-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">📊 Los cuatro sistemas, dibujados igual que en el examen</div>
          <div class="caption">Cada barra es una cuota: abajo la amortización (capital), arriba el interés. Misma escala en los cuatro.</div>
        </div>
      </div>
      <div class="ctlbar">
        <label class="sld">
          <span>Tasa por período: <b>{{ num(rate(), 1) }}%</b></span>
          <input type="range" min="1" max="20" step="1" [value]="rate()" (input)="rate.set(val($event))" />
        </label>
        <label class="sld">
          <span>Cuotas: <b>{{ n() }}</b></span>
          <input type="range" min="3" max="8" step="1" [value]="n()" (input)="n.set(val($event))" />
        </label>
      </div>
      <div class="grid4">
        @for (s of systems(); track s.kind) {
          <div class="panel">
            <div class="ph"><b>{{ s.name }}</b><span>interés total {{ num(s.total, 2) }}</span></div>
            <svg class="chart small" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
              <line [attr.x1]="pad" [attr.y1]="base" [attr.x2]="w - pad" [attr.y2]="base" class="ax" />
              @for (b of s.bars; track b.t) {
                <rect [attr.x]="b.x" [attr.y]="b.ya" [attr.width]="b.bw" [attr.height]="b.ha" class="amort" />
                <rect [attr.x]="b.x" [attr.y]="b.yi" [attr.width]="b.bw" [attr.height]="b.hi" class="int" />
                <text [attr.x]="b.x + b.bw / 2" [attr.y]="base + 14" text-anchor="middle" class="tick">{{ b.t }}</text>
              }
            </svg>
            <div class="rule">{{ s.rule }}</div>
          </div>
        }
      </div>
      <div class="legend">
        <span><i class="li amort"></i> amortización (devuelve capital)</span>
        <span><i class="li int"></i> interés (costo del dinero)</span>
      </div>
      <div class="status">
        Préstamo de $1.000 al {{ num(rate(), 1) }}% en {{ n() }} cuotas. Del más barato al más caro en intereses:
        <strong>{{ ranking() }}</strong>. El directo paga lo mismo que el bullet pero devuelve el capital antes, así que su costo efectivo
        es mayor: <strong>{{ num(directoTir(), 2) }}%</strong> por período, aunque la tasa diga {{ num(rate(), 1) }}%.
      </div>
    </div>
  `,
  styles: `
    .grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 6px; }
    @media (max-width: 1100px) { .grid4 { grid-template-columns: repeat(2, 1fr); } }
    .panel { background: #10151f; border: 1px solid var(--border); border-radius: 10px; padding: 8px 10px; }
    .ph { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; font-size: 0.85rem; }
    .ph b { color: #fff; font-size: 0.95rem; }
    .ph span { color: var(--text-dim); font-size: 0.75rem; font-family: Consolas, monospace; }
    .rule { font-size: 0.74rem; color: var(--text-dim); line-height: 1.35; margin-top: 2px; }
    .amort { fill: #58a6ff; }
    .int { fill: #ffa657; }
    .li { display: inline-block; width: 12px; height: 10px; border-radius: 2px; }
    .li.amort { background: #58a6ff; }
    .li.int { background: #ffa657; }
    @media (max-width: 640px) { .grid4 { grid-template-columns: 1fr; } }
  `,
})
export class LoanshapesDetail {
  readonly num = num;
  readonly val = val;
  readonly w = W;
  readonly h = H;
  readonly pad = PAD;
  readonly base = BASE;

  readonly rate = signal(10);
  readonly n = signal(4);

  private readonly data = computed(() => {
    const r = this.rate() / 100;
    const n = this.n();
    return (['frances', 'aleman', 'bullet', 'directo'] as Kind[]).map((kind) => ({ kind, rows: schedule(kind, 1000, r, n) }));
  });

  readonly systems = computed(() => {
    const data = this.data();
    const max = Math.max(...data.flatMap((d) => d.rows.map((x) => x.a + x.i)));
    const scale = (BASE - 10) / max;
    const n = this.n();
    const slot = (W - 2 * PAD) / n;
    const bw = slot * 0.62;
    return data.map((d) => ({
      kind: d.kind,
      name: NAMES[d.kind].name,
      rule: NAMES[d.kind].rule,
      total: d.rows.reduce((s, x) => s + x.i, 0),
      bars: d.rows.map((x, k) => {
        const ha = x.a * scale;
        const hi = x.i * scale;
        return { t: x.t, x: PAD + k * slot + (slot - bw) / 2, bw, ha, ya: BASE - ha, hi, yi: BASE - ha - hi };
      }),
    }));
  });

  readonly ranking = computed(() => {
    const sorted = [...this.systems()].sort((a, b) => a.total - b.total);
    return sorted
      .map((s, k) => {
        const label = s.name + ' (' + num(s.total, 2) + ')';
        if (k === 0) return label;
        return (Math.abs(s.total - sorted[k - 1].total) < 0.005 ? ' = ' : ' < ') + label;
      })
      .join('');
  });

  /** tasa que iguala las cuotas del sistema directo con el capital prestado */
  readonly directoTir = computed(() => {
    const r = this.rate() / 100;
    const n = this.n();
    const cuota = 1000 / n + 1000 * r;
    let lo = 0;
    let hi = 1;
    for (let k = 0; k < 80; k++) {
      const m = (lo + hi) / 2;
      let v = 0;
      for (let t = 1; t <= n; t++) v += cuota / Math.pow(1 + m, t);
      if (v > 1000) lo = m;
      else hi = m;
    }
    return lo * 100;
  });
}
