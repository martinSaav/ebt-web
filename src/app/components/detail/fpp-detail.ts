import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { num, val } from './fmt';

/*
 * Frontera de Posibilidades de Producción con el ejemplo de la clase
 * (peces / vegetales). Se elige un plan de producción y el simulador dice si
 * es eficiente, ineficiente o inalcanzable, y cuánto cuesta el próximo kilo.
 */

/** combinaciones A–E de la clase: [peces, vegetales] */
const PTS: [number, number][] = [
  [0, 60],
  [10, 55],
  [20, 45],
  [30, 30],
  [40, 0],
];
const NAMES = ['A', 'B', 'C', 'D', 'E'];

const W = 640;
const H = 380;
const X0 = 58;
const X1 = 620;
const Y0 = 334;
const Y1 = 18;
const XMAX = 58;
const YMAX = 88;

/** vegetales máximos para x peces, sobre la frontera original */
function frontier(x: number): number | null {
  if (x < 0 || x > 40) return null;
  for (let i = 0; i < PTS.length - 1; i++) {
    const [xa, ya] = PTS[i];
    const [xb, yb] = PTS[i + 1];
    if (x <= xb) return ya + ((x - xa) / (xb - xa)) * (yb - ya);
  }
  return 0;
}

/** kg de vegetales que cuesta 1 kg más de peces, en el tramo donde está x */
function slope(x: number): number | null {
  if (x < 0 || x >= 40) return null;
  for (let i = 0; i < PTS.length - 1; i++) {
    const [xa, ya] = PTS[i];
    const [xb, yb] = PTS[i + 1];
    if (x < xb) return (ya - yb) / (xb - xa);
  }
  return null;
}

@Component({
  selector: 'app-fpp-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">🐟 Frontera de posibilidades: ¿se puede producir ese plan?</div>
          <div class="caption">Elegí cuántos peces y vegetales querés producir y mirá dónde cae el punto.</div>
        </div>
        <button class="ctl" (click)="snap()" [disabled]="!canSnap()">📍 Llevar a la frontera</button>
      </div>

      <div class="ctlbar">
        <label class="sld">
          <span>Peces: <b>{{ px() }} kg</b></span>
          <input type="range" min="0" max="55" step="1" [value]="px()" (input)="px.set(val($event))" />
        </label>
        <label class="sld">
          <span>Vegetales: <b>{{ py() }} kg</b></span>
          <input type="range" min="0" max="85" step="1" [value]="py()" (input)="py.set(val($event))" />
        </label>
        <label class="sld">
          <span>Recursos y tecnología: <b>{{ growth() >= 0 ? '+' : '' }}{{ growth() }}%</b></span>
          <input type="range" min="-30" max="40" step="5" [value]="growth()" (input)="growth.set(val($event))" />
        </label>
      </div>

      <svg class="chart" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
        @for (t of xTicks; track t) {
          <line [attr.x1]="sx(t)" [attr.y1]="y0" [attr.x2]="sx(t)" [attr.y2]="y1" class="grid" />
          <text [attr.x]="sx(t)" [attr.y]="y0 + 16" text-anchor="middle" class="tick">{{ t }}</text>
        }
        @for (t of yTicks; track t) {
          <line [attr.x1]="x0" [attr.y1]="sy(t)" [attr.x2]="x1" [attr.y2]="sy(t)" class="grid" />
          <text [attr.x]="x0 - 8" [attr.y]="sy(t) + 4" text-anchor="end" class="tick">{{ t }}</text>
        }
        <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x1" [attr.y2]="y0" class="ax" />
        <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x0" [attr.y2]="y1" class="ax" />
        <text [attr.x]="(x0 + x1) / 2" [attr.y]="h - 8" text-anchor="middle" class="axl">Peces (kg)</text>
        <text [attr.x]="20" [attr.y]="(y0 + y1) / 2" text-anchor="middle" class="axl" [attr.transform]="'rotate(-90 20 ' + (y0 + y1) / 2 + ')'">Vegetales (kg)</text>

        <!-- zona alcanzable -->
        <polygon [attr.points]="area()" class="reach" />
        @if (growth() !== 0) {
          <polyline [attr.points]="baseLine" class="base" />
        }
        <polyline [attr.points]="line()" class="fpp" />
        @for (p of scaled(); track p.name) {
          <circle [attr.cx]="sx(p.x)" [attr.cy]="sy(p.y)" r="4" class="knot" />
          <text [attr.x]="sx(p.x) + 8" [attr.y]="sy(p.y) - 7" class="lab knotl">{{ p.name }}</text>
        }

        <!-- el plan elegido -->
        <line [attr.x1]="sx(px())" [attr.y1]="y0" [attr.x2]="sx(px())" [attr.y2]="sy(py())" class="guide" />
        <line [attr.x1]="x0" [attr.y1]="sy(py())" [attr.x2]="sx(px())" [attr.y2]="sy(py())" class="guide" />
        <circle [attr.cx]="sx(px())" [attr.cy]="sy(py())" r="8" class="plan" [class.eff]="kind() === 'eff'" [class.in]="kind() === 'in'" [class.out]="kind() === 'out'" />
      </svg>

      <div class="kpis">
        <div class="kpi" [class.good]="kind() === 'eff'" [class.warn]="kind() === 'in'" [class.bad]="kind() === 'out'">
          <div class="k">Tu plan</div>
          <div class="v">{{ kindLabel() }}</div>
          <div class="s">{{ px() }} kg de peces y {{ py() }} kg de vegetales</div>
        </div>
        <div class="kpi info">
          <div class="k">Máximo de vegetales con esos peces</div>
          <div class="v">{{ maxY() === null ? '—' : num(maxY()!, 1) + ' kg' }}</div>
          <div class="s">El punto de la frontera en esa vertical</div>
        </div>
        <div class="kpi info">
          <div class="k">Costo de 1 kg más de peces</div>
          <div class="v">{{ cost() === null ? '—' : num(cost()!, 1) + ' kg veg.' }}</div>
          <div class="s">La pendiente de la frontera en ese tramo</div>
        </div>
      </div>

      <div class="status" [class.good]="kind() === 'eff'" [class.warn]="kind() === 'in'" [class.bad]="kind() === 'out'">
        <span [innerHTML]="verdict()"></span>
      </div>
    </div>
  `,
  styles: `
    .reach { fill: rgba(52, 211, 153, 0.08); }
    .fpp { fill: none; stroke: #34d399; stroke-width: 3; stroke-linejoin: round; }
    .base { fill: none; stroke: #6b7695; stroke-width: 1.5; stroke-dasharray: 6 5; }
    .knot { fill: #0d1117; stroke: #34d399; stroke-width: 2; }
    .knotl { fill: #34d399; }
    .plan { stroke: #0d1117; stroke-width: 2; }
    .plan.eff { fill: #7ee787; }
    .plan.in { fill: #ffd54f; }
    .plan.out { fill: #ef5350; }
  `,
})
export class FppDetail {
  readonly w = W;
  readonly h = H;
  readonly x0 = X0;
  readonly x1 = X1;
  readonly y0 = Y0;
  readonly y1 = Y1;
  readonly xTicks = [0, 10, 20, 30, 40, 50];
  readonly yTicks = [0, 20, 40, 60, 80];
  readonly num = num;
  readonly val = val;

  readonly px = signal(20);
  readonly py = signal(30);
  /** corrimiento de la frontera, en % */
  readonly growth = signal(0);

  private readonly g = computed(() => 1 + this.growth() / 100);

  sx(x: number): number {
    return X0 + (x / XMAX) * (X1 - X0);
  }
  sy(y: number): number {
    return Y0 - (y / YMAX) * (Y0 - Y1);
  }

  readonly baseLine = PTS.map(([x, y]) => this.sx(x) + ',' + this.sy(y)).join(' ');

  readonly scaled = computed(() => PTS.map(([x, y], i) => ({ name: NAMES[i], x: x * this.g(), y: y * this.g() })));
  readonly line = computed(() => this.scaled().map((p) => this.sx(p.x) + ',' + this.sy(p.y)).join(' '));
  readonly area = computed(() => this.sx(0) + ',' + this.sy(0) + ' ' + this.line());

  /** vegetales máximos para los peces elegidos, con la frontera corrida */
  readonly maxY = computed(() => {
    const y = frontier(this.px() / this.g());
    return y === null ? null : y * this.g();
  });
  readonly cost = computed(() => slope(this.px() / this.g()));

  readonly kind = computed<'eff' | 'in' | 'out'>(() => {
    const m = this.maxY();
    if (m === null) return 'out';
    if (Math.abs(this.py() - m) <= 1) return 'eff';
    return this.py() < m ? 'in' : 'out';
  });

  readonly kindLabel = computed(() => ({ eff: 'Eficiente', in: 'Ineficiente', out: 'Inalcanzable' })[this.kind()]);
  readonly canSnap = computed(() => this.maxY() !== null && this.kind() !== 'eff');

  snap(): void {
    const m = this.maxY();
    if (m !== null) this.py.set(Math.round(m));
  }

  readonly verdict = computed(() => {
    const k = this.kind();
    const c = this.cost();
    const tail = c === null ? '' : ' En este tramo, cada kilo extra de peces cuesta <strong>' + num(c, 1) + ' kg de vegetales</strong>; más a la derecha cuesta más, porque el costo de oportunidad es creciente.';
    if (k === 'eff') {
      return '<strong>Sobre la frontera:</strong> todos los factores están en uso. Para producir más de un bien hay que resignar del otro.' + tail;
    }
    if (k === 'in') {
      const m = this.maxY()!;
      return '<strong>Debajo de la frontera:</strong> hay recursos ociosos. Con los mismos peces podrías producir hasta <strong>' + num(m, 1) + ' kg</strong> de vegetales, o sea ' + num(m - this.py(), 1) + ' kg más, <strong>sin resignar nada</strong>. Por eso el costo de oportunidad presupone pleno empleo.';
    }
    return '<strong>Por encima de la frontera:</strong> no alcanzan los factores. Solo se llega si la frontera se corre hacia afuera: más capital, más trabajo, mejor tecnología o nuevos recursos. Probá el tercer control.';
  });
}
