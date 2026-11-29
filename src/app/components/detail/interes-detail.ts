import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { money, num, val, short } from './fmt';

/*
 * Interés simple contra compuesto. Arranca con el gráfico de la clase:
 * 10.000 al 10% anual durante 30 años.
 */

const W = 640;
const H = 320;
const X0 = 78;
const X1 = 622;
const Y0 = 278;
const Y1 = 18;

@Component({
  selector: 'app-interes-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">📈 Interés simple vs compuesto</div>
          <div class="caption">El mismo capital y la misma tasa. La única diferencia es si los intereses se suman al capital.</div>
        </div>
        <button class="ctl" (click)="reset()">↺ Ejemplo de la clase</button>
      </div>

      <div class="ctlbar">
        <label class="sld">
          <span>Capital inicial: <b>{{ money(cap()) }}</b></span>
          <input type="range" min="1000" max="100000" step="1000" [value]="cap()" (input)="cap.set(val($event))" />
        </label>
        <label class="sld">
          <span>Tasa por período: <b>{{ num(rate(), 1) }}%</b></span>
          <input type="range" min="0.5" max="30" step="0.5" [value]="rate()" (input)="rate.set(val($event))" />
        </label>
        <label class="sld">
          <span>Períodos: <b>{{ n() }}</b></span>
          <input type="range" min="1" max="40" step="1" [value]="n()" (input)="n.set(val($event))" />
        </label>
      </div>

      <svg class="chart" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
        @for (t of yTicks(); track t) {
          <line [attr.x1]="x0" [attr.y1]="sy(t)" [attr.x2]="x1" [attr.y2]="sy(t)" class="grid" />
          <text [attr.x]="x0 - 8" [attr.y]="sy(t) + 4" text-anchor="end" class="tick">{{ short(t) }}</text>
        }
        @for (t of xTicks(); track t) {
          <text [attr.x]="sx(t)" [attr.y]="y0 + 16" text-anchor="middle" class="tick">{{ t }}</text>
        }
        <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x1" [attr.y2]="y0" class="ax" />
        <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x0" [attr.y2]="y1" class="ax" />
        <text [attr.x]="(x0 + x1) / 2" [attr.y]="h - 6" text-anchor="middle" class="axl">Períodos</text>

        <polygon [attr.points]="gapPoly()" class="gap" />
        <polyline [attr.points]="simpleLine()" class="simple" />
        <polyline [attr.points]="compLine()" class="comp" />
        <circle [attr.cx]="sx(n())" [attr.cy]="sy(vfSimple())" r="5" class="pt s" />
        <circle [attr.cx]="sx(n())" [attr.cy]="sy(vfComp())" r="5" class="pt c" />
      </svg>

      <div class="legend">
        <span><i style="background:#58a6ff"></i> interés simple: P · (1 + i · n)</span>
        <span><i style="background:#f0883e"></i> interés compuesto: P · (1 + i)ⁿ</span>
        <span><i style="background:rgba(240,136,62,.3);height:10px"></i> intereses sobre intereses</span>
      </div>

      <div class="kpis">
        <div class="kpi info">
          <div class="k">Valor futuro simple</div>
          <div class="v">{{ money(vfSimple()) }}</div>
          <div class="s">Intereses: {{ money(vfSimple() - cap()) }}</div>
        </div>
        <div class="kpi warn">
          <div class="k">Valor futuro compuesto</div>
          <div class="v">{{ money(vfComp()) }}</div>
          <div class="s">Intereses: {{ money(vfComp() - cap()) }}</div>
        </div>
        <div class="kpi good">
          <div class="k">Diferencia</div>
          <div class="v">{{ money(vfComp() - vfSimple()) }}</div>
          <div class="s">El compuesto es {{ num(vfComp() / vfSimple(), 2) }} veces el simple</div>
        </div>
      </div>

      <div class="status">
        <span [innerHTML]="text()"></span>
      </div>
    </div>
  `,
  styles: `
    .simple { fill: none; stroke: #58a6ff; stroke-width: 3; }
    .comp { fill: none; stroke: #f0883e; stroke-width: 3; }
    .gap { fill: rgba(240, 136, 62, 0.14); }
    .pt { stroke: #0d1117; stroke-width: 2; }
    .pt.s { fill: #58a6ff; }
    .pt.c { fill: #f0883e; }
  `,
})
export class InteresDetail {
  readonly w = W;
  readonly h = H;
  readonly x0 = X0;
  readonly x1 = X1;
  readonly y0 = Y0;
  readonly y1 = Y1;
  readonly money = money;
  readonly short = short;
  readonly num = num;
  readonly val = val;

  readonly cap = signal(10000);
  readonly rate = signal(10);
  readonly n = signal(30);

  private readonly i = computed(() => this.rate() / 100);
  private simple(k: number): number {
    return this.cap() * (1 + this.i() * k);
  }
  private comp(k: number): number {
    return this.cap() * Math.pow(1 + this.i(), k);
  }
  readonly vfSimple = computed(() => this.simple(this.n()));
  readonly vfComp = computed(() => this.comp(this.n()));

  private readonly ymax = computed(() => this.vfComp() * 1.06);

  sx(k: number): number {
    return X0 + (k / this.n()) * (X1 - X0);
  }
  sy(v: number): number {
    return Y0 - (v / this.ymax()) * (Y0 - Y1);
  }

  private readonly ks = computed(() => Array.from({ length: this.n() + 1 }, (_, k) => k));
  readonly simpleLine = computed(() => this.ks().map((k) => this.sx(k) + ',' + this.sy(this.simple(k))).join(' '));
  readonly compLine = computed(() => this.ks().map((k) => this.sx(k) + ',' + this.sy(this.comp(k))).join(' '));
  readonly gapPoly = computed(() => {
    const up = this.ks().map((k) => this.sx(k) + ',' + this.sy(this.comp(k)));
    const down = [...this.ks()].reverse().map((k) => this.sx(k) + ',' + this.sy(this.simple(k)));
    return [...up, ...down].join(' ');
  });

  readonly xTicks = computed(() => {
    const n = this.n();
    const step = n <= 10 ? 1 : n <= 20 ? 2 : 5;
    const out: number[] = [];
    for (let k = 0; k <= n; k += step) out.push(k);
    return out;
  });
  readonly yTicks = computed(() => {
    const raw = this.ymax() / 4;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
    const out: number[] = [];
    for (let t = 0; t <= this.ymax(); t += step) out.push(t);
    return out;
  });

  reset(): void {
    this.cap.set(10000);
    this.rate.set(10);
    this.n.set(30);
  }

  readonly text = computed(() => {
    if (this.n() === 1) {
      return 'Con <strong>un solo período</strong> las dos fórmulas dan lo mismo: todavía no hubo intereses para capitalizar. Subí la cantidad de períodos.';
    }
    const extra = this.vfComp() - this.vfSimple();
    return 'En el simple siempre trabaja el capital original: suma <strong>' + money(this.cap() * this.i()) + '</strong> por período, en línea recta. En el compuesto cada interés se suma al capital y genera más interés: después de ' + this.n() + ' períodos, <strong>' + money(extra) + '</strong> son intereses ganados sobre intereses.';
  });
}
