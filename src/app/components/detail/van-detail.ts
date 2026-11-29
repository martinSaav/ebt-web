import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { money, num, pct, val, short } from './fmt';

/*
 * VAN, TIR y período de repago sobre un flujo de fondos editable.
 * Arranca con el proyecto de la clase: −1.335, 668, 668 y 990,55 con una
 * TREMA del 10% → VAN = $568,55.
 */

const W = 640;
const H = 300;
const X0 = 70;
const X1 = 622;
const Y0 = 262;
const Y1 = 18;
const RMAX = 0.6;
const CLASE = [668, 668, 990.55, 0, 0, 0];

function npv(inv: number, flows: number[], r: number): number {
  return flows.reduce((s, f, t) => s + f / Math.pow(1 + r, t + 1), -inv);
}

@Component({
  selector: 'app-van-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">📈 VAN, TIR y repago: ¿se hace el proyecto?</div>
          <div class="caption">Editá la inversión y los flujos, y mové la TREMA. La curva muestra el VAN para cada tasa de descuento.</div>
        </div>
        <button class="ctl" (click)="reset()">↺ Ejemplo de la clase</button>
      </div>

      <div class="ctlbar">
        <label class="fld">
          <span>Inversión inicial (año 0)</span>
          <input type="number" min="0" step="50" [value]="inv()" (input)="inv.set(val($event))" />
        </label>
        @for (y of years(); track y) {
          <label class="fld">
            <span>Flujo del año {{ y }}</span>
            <input type="number" step="50" [value]="flows()[y - 1]" (input)="setFlow(y - 1, val($event))" />
          </label>
        }
        <label class="sld">
          <span>Años del proyecto: <b>{{ n() }}</b></span>
          <input type="range" min="1" max="6" step="1" [value]="n()" (input)="n.set(val($event))" />
        </label>
        <label class="sld">
          <span>TREMA: <b>{{ num(trema(), 1) }}%</b></span>
          <input type="range" min="0" max="60" step="0.5" [value]="trema()" (input)="trema.set(val($event))" />
        </label>
      </div>

      <svg class="chart" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
        @for (t of yTicks(); track t) {
          <line [attr.x1]="x0" [attr.y1]="sy(t)" [attr.x2]="x1" [attr.y2]="sy(t)" class="grid" />
          <text [attr.x]="x0 - 8" [attr.y]="sy(t) + 4" text-anchor="end" class="tick">{{ short(t) }}</text>
        }
        @for (t of [0, 10, 20, 30, 40, 50, 60]; track t) {
          <text [attr.x]="sx(t / 100)" [attr.y]="y0 + 16" text-anchor="middle" class="tick">{{ t }}%</text>
        }
        <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x0" [attr.y2]="y1" class="ax" />
        <line [attr.x1]="x0" [attr.y1]="sy(0)" [attr.x2]="x1" [attr.y2]="sy(0)" class="zero" />
        <text [attr.x]="x1" [attr.y]="sy(0) - 6" text-anchor="end" class="tick">VAN = 0</text>
        <text [attr.x]="(x0 + x1) / 2" [attr.y]="h - 6" text-anchor="middle" class="axl">Tasa de descuento</text>

        <polyline [attr.points]="curve()" class="vanl" />

        @if (tirIn()) {
          <circle [attr.cx]="sx(tir()!)" [attr.cy]="sy(0)" r="6" class="tirpt" />
          <text [attr.x]="sx(tir()!) + 9" [attr.y]="sy(0) + 18" class="lab tirl">TIR {{ pct(tir()!, 1) }}</text>
        }
        <line [attr.x1]="sx(r())" [attr.y1]="y0" [attr.x2]="sx(r())" [attr.y2]="y1" class="guide" />
        <circle [attr.cx]="sx(r())" [attr.cy]="sy(van())" r="7" class="vanpt" [class.neg]="van() < 0" />
        <text [attr.x]="sx(r()) + (r() > 0.45 ? -10 : 10)" [attr.y]="y1 + 12" [attr.text-anchor]="r() > 0.45 ? 'end' : 'start'" class="lab tremal">TREMA</text>
      </svg>

      <div class="kpis">
        <div class="kpi" [class.good]="van() > 0.005" [class.bad]="van() < -0.005">
          <div class="k">VAN</div>
          <div class="v">{{ money(van(), 2) }}</div>
          <div class="s">{{ van() > 0.005 ? 'Agrega valor: se acepta' : van() < -0.005 ? 'Destruye valor: se rechaza' : 'Indiferente' }}</div>
        </div>
        <div class="kpi warn">
          <div class="k">TIR</div>
          <div class="v">{{ tir() === null ? '—' : pct(tir()!, 2) }}</div>
          <div class="s">La tasa que hace VAN = 0</div>
        </div>
        <div class="kpi info">
          <div class="k">Repago (descontado)</div>
          <div class="v">{{ payback() === null ? 'No se recupera' : num(payback()!, 2) + ' años' }}</div>
          <div class="s">Cuándo el acumulado llega a cero</div>
        </div>
      </div>

      <div class="tw">
        <table class="wt">
          <tr><th>Año</th><th>Flujo</th><th>Factor 1/(1+r)<sup>t</sup></th><th>Valor actual</th><th>Acumulado</th></tr>
          @for (row of table(); track row.t) {
            <tr>
              <td>{{ row.t }}</td>
              <td [class.neg]="row.f < 0">{{ money(row.f, 2) }}</td>
              <td>{{ num(row.factor, 4) }}</td>
              <td [class.neg]="row.pv < 0">{{ money(row.pv, 2) }}</td>
              <td [class.neg]="row.acc < 0" [class.pos]="row.acc > 0">{{ money(row.acc, 2) }}</td>
            </tr>
          }
          <tr class="tot"><td>VAN</td><td></td><td></td><td>{{ money(van(), 2) }}</td><td></td></tr>
        </table>
      </div>

      <div class="status" [class.good]="van() > 0.005" [class.bad]="van() < -0.005">
        <span [innerHTML]="text()"></span>
      </div>
    </div>
  `,
  styles: `
    .zero { stroke: #8b95b5; stroke-width: 1.2; }
    .vanl { fill: none; stroke: #d2a8ff; stroke-width: 3; }
    .vanpt { fill: #7ee787; stroke: #0d1117; stroke-width: 2; }
    .vanpt.neg { fill: #ef5350; }
    .tirpt { fill: #ffd54f; stroke: #0d1117; stroke-width: 2; }
    .tirl { fill: #ffd54f; }
    .tremal { fill: #9aa4bf; }
    .tw { margin: 12px 0; }
  `,
})
export class VanDetail {
  readonly w = W;
  readonly h = H;
  readonly x0 = X0;
  readonly x1 = X1;
  readonly y0 = Y0;
  readonly y1 = Y1;
  readonly money = money;
  readonly short = short;
  readonly num = num;
  readonly pct = pct;
  readonly val = val;

  readonly inv = signal(1335);
  readonly flows = signal<number[]>([...CLASE]);
  readonly n = signal(3);
  readonly trema = signal(10);

  readonly years = computed(() => Array.from({ length: this.n() }, (_, i) => i + 1));
  readonly r = computed(() => this.trema() / 100);
  private readonly used = computed(() => this.flows().slice(0, this.n()));

  setFlow(i: number, v: number): void {
    this.flows.update((f) => f.map((x, k) => (k === i ? v : x)));
  }

  reset(): void {
    this.inv.set(1335);
    this.flows.set([...CLASE]);
    this.n.set(3);
    this.trema.set(10);
  }

  readonly van = computed(() => npv(this.inv(), this.used(), this.r()));

  /** TIR por bisección; null si el VAN no cambia de signo entre −90% y 1000% */
  readonly tir = computed(() => {
    const f = (x: number) => npv(this.inv(), this.used(), x);
    let lo = -0.9;
    let hi = 10;
    if (f(lo) * f(hi) > 0) return null;
    for (let it = 0; it < 100; it++) {
      const mid = (lo + hi) / 2;
      if (f(lo) * f(mid) <= 0) hi = mid;
      else lo = mid;
    }
    return (lo + hi) / 2;
  });
  readonly tirIn = computed(() => this.tir() !== null && this.tir()! >= 0 && this.tir()! <= RMAX);

  readonly table = computed(() => {
    const rows = [{ t: 0, f: -this.inv(), factor: 1, pv: -this.inv(), acc: -this.inv() }];
    let acc = -this.inv();
    this.used().forEach((f, k) => {
      const factor = 1 / Math.pow(1 + this.r(), k + 1);
      acc += f * factor;
      rows.push({ t: k + 1, f, factor, pv: f * factor, acc });
    });
    return rows;
  });

  /** año (con fracción) en que el acumulado descontado pasa de negativo a positivo */
  readonly payback = computed(() => {
    const rows = this.table();
    for (let k = 1; k < rows.length; k++) {
      if (rows[k].acc >= 0 && rows[k - 1].acc < 0) return k - 1 + -rows[k - 1].acc / rows[k].pv;
    }
    return null;
  });

  /* ---- gráfico: VAN en función de la tasa ---- */
  private readonly samples = computed(() => Array.from({ length: 61 }, (_, k) => ({ x: k / 100, v: npv(this.inv(), this.used(), k / 100) })));
  private readonly range = computed(() => {
    const vs = this.samples().map((s) => s.v);
    let lo = Math.min(0, ...vs);
    let hi = Math.max(0, ...vs);
    if (hi - lo < 1) hi = lo + 1;
    const pad = (hi - lo) * 0.08;
    return { lo: lo - pad, hi: hi + pad };
  });
  readonly yTicks = computed(() => {
    const { lo, hi } = this.range();
    const raw = (hi - lo) / 5;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
    const out: number[] = [];
    for (let t = Math.ceil(lo / step) * step; t <= hi; t += step) out.push(Math.abs(t) < step / 1e6 ? 0 : t);
    return out;
  });

  sx(x: number): number {
    return X0 + (x / RMAX) * (X1 - X0);
  }
  sy(v: number): number {
    const { lo, hi } = this.range();
    return Y0 - ((v - lo) / (hi - lo)) * (Y0 - Y1);
  }
  readonly curve = computed(() => this.samples().map((s) => this.sx(s.x) + ',' + this.sy(s.v)).join(' '));

  readonly text = computed(() => {
    const v = this.van();
    const t = this.tir();
    const tirTxt = t === null ? '' : ' La TIR es <strong>' + pct(t, 2) + '</strong>: mientras la TREMA esté por debajo, el VAN es positivo. Son dos formas de mirar lo mismo.';
    if (v > 0.005) {
      return 'A una TREMA del ' + num(this.trema(), 1) + '%, el proyecto devuelve la inversión, paga el costo de oportunidad y además deja <strong>' + money(v, 2) + '</strong> de valor a pesos de hoy.' + tirTxt;
    }
    if (v < -0.005) {
      return 'A una TREMA del ' + num(this.trema(), 1) + '%, el proyecto <strong>destruye ' + money(-v, 2) + '</strong> de valor: rinde menos que la alternativa de inversión. Puede tener ganancia contable y aun así no convenir.' + tirTxt;
    }
    return 'VAN = 0: el proyecto rinde exactamente la TREMA. Es indiferente frente a la alternativa.' + tirTxt;
  });
}
