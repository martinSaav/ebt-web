import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { money, num, pct, val, short } from './fmt';

/*
 * Dos miradas de la inflación:
 *  - teoría cuantitativa (M·V = P·Q): cuánto de la emisión termina en precios;
 *  - poder de compra: qué le hace una inflación mensual a $100.000 en un año.
 */

const W = 640;
const H = 250;
const X0 = 70;
const X1 = 622;
const Y0 = 212;
const Y1 = 16;
const BASE = 100000;

@Component({
  selector: 'app-inflacion-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">💸 Inflación: de la emisión a los precios y al bolsillo</div>
          <div class="caption">{{ tab() === 'mv' ? 'Teoría cuantitativa: M · V = P · Q.' : 'Qué le pasa a $100.000 quietos durante un año.' }}</div>
        </div>
        <div class="seg">
          <button [class.on]="tab() === 'mv'" (click)="tab.set('mv')">M · V = P · Q</button>
          <button [class.on]="tab() === 'pc'" (click)="tab.set('pc')">Poder de compra</button>
        </div>
      </div>

      @if (tab() === 'mv') {
        <div class="ctlbar">
          <label class="sld">
            <span>Cantidad de dinero (M): <b>{{ sign(m()) }}%</b></span>
            <input type="range" min="0" max="200" step="5" [value]="m()" (input)="m.set(val($event))" />
          </label>
          <label class="sld">
            <span>Velocidad (V): <b>{{ sign(v()) }}%</b></span>
            <input type="range" min="-20" max="20" step="1" [value]="v()" (input)="v.set(val($event))" />
          </label>
          <label class="sld">
            <span>Producto real (Q): <b>{{ sign(q()) }}%</b></span>
            <input type="range" min="-10" max="10" step="1" [value]="q()" (input)="q.set(val($event))" />
          </label>
        </div>

        <div class="bars">
          @for (b of bars(); track b.k) {
            <div class="bar">
              <span class="bk">{{ b.k }}</span>
              <div class="track"><div class="fill" [class.neg]="b.v < 0" [class.p]="b.k === 'P'" [style.width.%]="b.w"></div></div>
              <span class="bv">{{ sign(b.v, 1) }}%</span>
            </div>
          }
        </div>

        <div class="kpis">
          <div class="kpi bad">
            <div class="k">Inflación (exacta)</div>
            <div class="v">{{ pct(exact()) }}</div>
            <div class="s">(1 + M)(1 + V) / (1 + Q) − 1</div>
          </div>
          <div class="kpi">
            <div class="k">Aproximación aditiva</div>
            <div class="v">{{ num(approx(), 1) }}%</div>
            <div class="s">%ΔM + %ΔV − %ΔQ</div>
          </div>
          <div class="kpi" [class.warn]="absErr() > 1">
            <div class="k">Error de la aproximación</div>
            <div class="v">{{ num(absErr(), 1) }} pts</div>
            <div class="s">Crece con el tamaño de las tasas</div>
          </div>
        </div>
        <div class="status">
          <span [innerHTML]="mvText()"></span>
        </div>
      } @else {
        <div class="ctlbar">
          <label class="sld">
            <span>Inflación mensual: <b>{{ num(im(), 1) }}%</b></span>
            <input type="range" min="0" max="60" step="0.1" [value]="im()" (input)="im.set(val($event))" />
          </label>
          <div class="presets">
            <button class="ctl" (click)="im.set(0.4)">0,4% (baja)</button>
            <button class="ctl" (click)="im.set(2.1)">2,1% (INDEC jul-2026)</button>
            <button class="ctl" (click)="im.set(6)">6%</button>
            <button class="ctl" (click)="im.set(51)">51% (híper)</button>
          </div>
        </div>

        <svg class="chart" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
          @for (t of [0, 25000, 50000, 75000, 100000]; track t) {
            <line [attr.x1]="x0" [attr.y1]="sy(t)" [attr.x2]="x1" [attr.y2]="sy(t)" class="grid" />
            <text [attr.x]="x0 - 8" [attr.y]="sy(t) + 4" text-anchor="end" class="tick">{{ short(t) }}</text>
          }
          @for (t of months; track t) {
            <text [attr.x]="sx(t)" [attr.y]="y0 + 16" text-anchor="middle" class="tick">{{ t }}</text>
          }
          <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x1" [attr.y2]="y0" class="ax" />
          <text [attr.x]="(x0 + x1) / 2" [attr.y]="h - 6" text-anchor="middle" class="axl">Meses</text>
          <polygon [attr.points]="area()" class="area" />
          <polyline [attr.points]="line()" class="pcl" />
          @for (pt of points(); track pt.k) {
            <circle [attr.cx]="sx(pt.k)" [attr.cy]="sy(pt.v)" r="3.5" class="dot" />
          }
        </svg>

        <div class="kpis">
          <div class="kpi bad">
            <div class="k">Inflación anual equivalente</div>
            <div class="v">{{ pct(annual()) }}</div>
            <div class="s">(1 + mensual)<sup>12</sup> − 1, no mensual × 12</div>
          </div>
          <div class="kpi" [class.good]="level().c === 'good'" [class.warn]="level().c === 'warn'" [class.bad]="level().c === 'bad'">
            <div class="k">Nivel</div>
            <div class="v">{{ level().t }}</div>
            <div class="s">{{ level().s }}</div>
          </div>
          <div class="kpi info">
            <div class="k">$100.000 dentro de un año compran</div>
            <div class="v">{{ money(points()[12].v) }}</div>
            <div class="s">Perdieron {{ pct(1 - points()[12].v / 100000) }} de su poder de compra</div>
          </div>
          <div class="kpi">
            <div class="k">Se reduce a la mitad en</div>
            <div class="v">{{ half() }}</div>
            <div class="s">ln 2 / ln(1 + inflación mensual)</div>
          </div>
        </div>
        <div class="status">
          La inflación ataca las tres funciones del dinero, y la primera que cae es la de <strong>depósito de valor</strong>: la caja quieta pierde
          todos los meses. Mirá también la trampa de anualizar: {{ num(im(), 1) }}% mensual × 12 daría {{ num(im() * 12, 1) }}%, pero el valor correcto es
          <strong>{{ pct(annual()) }}</strong> porque las variaciones se componen.
        </div>
      }
    </div>
  `,
  styles: `
    .bars { display: flex; flex-direction: column; gap: 8px; background: #171e2e; border: 1px solid var(--border); border-radius: 10px; padding: 14px; }
    .bar { display: grid; grid-template-columns: 26px 1fr 78px; align-items: center; gap: 10px; }
    .bk { font-weight: 800; color: #fff; font-family: Consolas, monospace; }
    .track { height: 16px; background: #10151f; border-radius: 8px; overflow: hidden; border: 1px solid var(--border); }
    .fill { height: 100%; background: #58a6ff; border-radius: 8px; transition: width 0.15s; }
    .fill.neg { background: #8b95b5; }
    .fill.p { background: #ef5350; }
    .bv { font-family: Consolas, monospace; font-size: 0.86rem; text-align: right; color: var(--text); }
    .presets { display: flex; flex-wrap: wrap; gap: 6px; align-items: flex-end; }
    .area { fill: rgba(239, 83, 80, 0.12); }
    .pcl { fill: none; stroke: #ef5350; stroke-width: 3; }
    .dot { fill: #ef5350; stroke: #0d1117; stroke-width: 1.5; }
  `,
})
export class InflacionDetail {
  readonly w = W;
  readonly h = H;
  readonly x0 = X0;
  readonly x1 = X1;
  readonly y0 = Y0;
  readonly money = money;
  readonly short = short;
  readonly num = num;
  readonly pct = pct;
  readonly val = val;
  readonly months = Array.from({ length: 13 }, (_, i) => i);

  readonly tab = signal<'mv' | 'pc'>('mv');

  /* ---- M·V = P·Q (variaciones en %) ---- */
  readonly m = signal(40);
  readonly v = signal(0);
  readonly q = signal(2);

  readonly exact = computed(() => ((1 + this.m() / 100) * (1 + this.v() / 100)) / (1 + this.q() / 100) - 1);
  readonly approx = computed(() => this.m() + this.v() - this.q());
  readonly absErr = computed(() => Math.abs(this.approx() - this.exact() * 100));

  readonly bars = computed(() => {
    const p = this.exact() * 100;
    const vals = [
      { k: 'M', v: this.m() },
      { k: 'V', v: this.v() },
      { k: 'Q', v: this.q() },
      { k: 'P', v: p },
    ];
    const max = Math.max(10, ...vals.map((x) => Math.abs(x.v)));
    return vals.map((x) => ({ ...x, w: (Math.abs(x.v) / max) * 100 }));
  });

  sign(x: number, d = 0): string {
    return (x > 0 ? '+' : x < 0 ? '−' : '') + num(Math.abs(x), d);
  }

  readonly mvText = computed(() => {
    const pi = this.exact();
    if (this.v() === 0 && this.q() === 0) {
      return 'Con V y Q quietos, <strong>todo el aumento de M termina en P</strong>: la inflación es igual a la emisión (' + pct(pi) + '). Es la versión más dura de la teoría cuantitativa; la discusión real es qué tan estables son V y Q.';
    }
    if (pi <= 0) {
      return 'Acá los precios no suben: lo que crece el producto (o lo que cae la velocidad) absorbe la emisión. Resultado: <strong>' + pct(pi) + '</strong>.';
    }
    return 'La emisión de ' + this.sign(this.m()) + '% se reparte entre precios y producto. Como la relación es <strong>multiplicativa</strong>, la inflación exacta es <strong>' + pct(pi) + '</strong> y no los ' + num(this.approx(), 1) + '% que da la suma y resta.';
  });

  /* ---- poder de compra ---- */
  readonly im = signal(2.1);

  sx(k: number): number {
    return X0 + (k / 12) * (X1 - X0);
  }
  sy(v: number): number {
    return Y0 - (v / 105000) * (Y0 - Y1);
  }

  readonly points = computed(() => {
    const i = this.im() / 100;
    return this.months.map((k) => ({ k, v: BASE / Math.pow(1 + i, k) }));
  });
  readonly line = computed(() => this.points().map((p) => this.sx(p.k) + ',' + this.sy(p.v)).join(' '));
  readonly area = computed(() => this.sx(0) + ',' + Y0 + ' ' + this.line() + ' ' + this.sx(12) + ',' + Y0);

  readonly annual = computed(() => Math.pow(1 + this.im() / 100, 12) - 1);

  readonly level = computed(() => {
    const a = this.annual();
    if (this.im() > 50) return { t: 'Hiperinflación', s: 'Más de 50% mensual (si dura 3 meses seguidos)', c: 'bad' };
    if (a > 0.2) return { t: 'Alta', s: 'Más de 20% anual', c: 'bad' };
    if (a >= 0.1) return { t: 'Media', s: 'Entre 10% y 20% anual', c: 'warn' };
    return { t: 'Baja', s: 'Menos de 10% anual', c: 'good' };
  });

  readonly half = computed(() => {
    const i = this.im() / 100;
    if (i <= 0) return 'nunca';
    const n = Math.log(2) / Math.log(1 + i);
    return n >= 24 ? num(n / 12, 1) + ' años' : num(n, 1) + ' meses';
  });
}
