import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { money, num, pct, val } from './fmt';

/*
 * Elasticidad e ingreso total sobre una demanda lineal (Q = 100 − 10P):
 * la misma recta es elástica arriba e inelástica abajo, y la facturación
 * es máxima justo donde la elasticidad vale 1.
 * Abajo, una calculadora de elasticidad arco (punto medio).
 */

const W = 320;
const H = 260;
const X0 = 46;
const X1 = 308;
const Y0 = 222;
const Y1 = 14;

function kindOf(e: number): string {
  if (!isFinite(e)) return 'Perfectamente elástica';
  if (e < 0.005) return 'Perfectamente inelástica';
  if (Math.abs(e - 1) < 0.01) return 'Unitaria';
  return e < 1 ? 'Inelástica' : 'Elástica';
}

@Component({
  selector: 'app-elasticity-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">📐 Elasticidad y facturación: ¿me conviene subir el precio?</div>
          <div class="caption">Demanda lineal Q = 100 − 10P. Mové el precio: la elasticidad cambia a lo largo de la misma recta.</div>
        </div>
      </div>

      <div class="ctlbar">
        <label class="sld">
          <span>Precio: <b>{{ money(p(), 2) }}</b></span>
          <input type="range" min="0.5" max="9.5" step="0.25" [value]="p()" (input)="p.set(val($event))" />
        </label>
      </div>

      <div class="two">
        <svg class="chart small" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
          <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x1" [attr.y2]="y0" class="ax" />
          <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x0" [attr.y2]="y1" class="ax" />
          @for (t of [0, 25, 50, 75, 100]; track t) {
            <text [attr.x]="ax(t)" [attr.y]="y0 + 15" text-anchor="middle" class="tick">{{ t }}</text>
          }
          @for (t of [2, 4, 6, 8, 10]; track t) {
            <text [attr.x]="x0 - 6" [attr.y]="ay(t) + 4" text-anchor="end" class="tick">{{ '$' + t }}</text>
          }
          <text [attr.x]="(x0 + x1) / 2" [attr.y]="h - 4" text-anchor="middle" class="axl">Cantidad</text>

          <!-- la facturación es el rectángulo P × Q -->
          <rect [attr.x]="x0" [attr.y]="ay(p())" [attr.width]="ax(q()) - x0" [attr.height]="y0 - ay(p())" class="rev" />
          <line [attr.x1]="ax(0)" [attr.y1]="ay(10)" [attr.x2]="ax(50)" [attr.y2]="ay(5)" class="dl el" />
          <line [attr.x1]="ax(50)" [attr.y1]="ay(5)" [attr.x2]="ax(100)" [attr.y2]="ay(0)" class="dl inel" />
          <text [attr.x]="ax(20) + 8" [attr.y]="ay(8) - 6" class="lab elt">elástica</text>
          <text [attr.x]="ax(72) + 8" [attr.y]="ay(2.8) - 6" class="lab inelt">inelástica</text>
          <circle [attr.cx]="ax(50)" [attr.cy]="ay(5)" r="4" class="mid" />
          <circle [attr.cx]="ax(q())" [attr.cy]="ay(p())" r="7" class="pt" />
          <text [attr.x]="x0 + (ax(q()) - x0) / 2" [attr.y]="ay(p()) + (y0 - ay(p())) / 2 + 4" text-anchor="middle" class="lab revt">P × Q</text>
        </svg>

        <svg class="chart small" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
          <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x1" [attr.y2]="y0" class="ax" />
          <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x0" [attr.y2]="y1" class="ax" />
          @for (t of [0, 2, 4, 6, 8, 10]; track t) {
            <text [attr.x]="bx(t)" [attr.y]="y0 + 15" text-anchor="middle" class="tick">{{ '$' + t }}</text>
          }
          @for (t of [50, 100, 150, 200, 250]; track t) {
            <text [attr.x]="x0 - 6" [attr.y]="by(t) + 4" text-anchor="end" class="tick">{{ t }}</text>
          }
          <text [attr.x]="(x0 + x1) / 2" [attr.y]="h - 4" text-anchor="middle" class="axl">Precio → facturación (P × Q)</text>
          <line [attr.x1]="bx(5)" [attr.y1]="y0" [attr.x2]="bx(5)" [attr.y2]="by(250)" class="guide" />
          <text [attr.x]="bx(5)" [attr.y]="by(250) - 6" text-anchor="middle" class="tick">máximo: Ep = 1</text>
          <polyline [attr.points]="itCurve" class="it" />
          <circle [attr.cx]="bx(p())" [attr.cy]="by(it())" r="7" class="pt" />
        </svg>
      </div>

      <div class="kpis">
        <div class="kpi info">
          <div class="k">Cantidad vendida</div>
          <div class="v">{{ num(q(), 1) }}</div>
          <div class="s">Q = 100 − 10 × {{ num(p(), 2) }}</div>
        </div>
        <div class="kpi" [class.bad]="ep() > 1.01" [class.good]="ep() < 0.99" [class.warn]="ep() >= 0.99 && ep() <= 1.01">
          <div class="k">Elasticidad en ese punto</div>
          <div class="v">{{ num(ep(), 2) }}</div>
          <div class="s">{{ kind() }} · (P/Q) · (ΔQ/ΔP)</div>
        </div>
        <div class="kpi info">
          <div class="k">Facturación</div>
          <div class="v">{{ money(it(), 2) }}</div>
          <div class="s">Máximo posible: $250,00 con P = $5</div>
        </div>
      </div>

      <div class="status" [class.bad]="ep() > 1.01" [class.good]="ep() < 0.99" [class.warn]="ep() >= 0.99 && ep() <= 1.01">
        <span [innerHTML]="verdict()"></span>
      </div>

      <div class="sub">🧮 Calculadora de elasticidad arco (punto medio)</div>
      <div class="ctlbar">
        <label class="fld"><span>Precio inicial</span><input type="number" step="any" [value]="p1()" (input)="p1.set(val($event))" /></label>
        <label class="fld"><span>Cantidad inicial</span><input type="number" step="any" [value]="q1()" (input)="q1.set(val($event))" /></label>
        <label class="fld"><span>Precio final</span><input type="number" step="any" [value]="p2()" (input)="p2.set(val($event))" /></label>
        <label class="fld"><span>Cantidad final</span><input type="number" step="any" [value]="q2()" (input)="q2.set(val($event))" /></label>
      </div>
      @if (arc(); as a) {
        <div class="kpis">
          <div class="kpi">
            <div class="k">%ΔQ (sobre el promedio)</div>
            <div class="v">{{ pct(a.dq) }}</div>
            <div class="s">{{ num(q2() - q1(), 2) }} / {{ num((q1() + q2()) / 2, 2) }}</div>
          </div>
          <div class="kpi">
            <div class="k">%ΔP (sobre el promedio)</div>
            <div class="v">{{ pct(a.dp) }}</div>
            <div class="s">{{ num(p2() - p1(), 2) }} / {{ num((p1() + p2()) / 2, 2) }}</div>
          </div>
          <div class="kpi warn">
            <div class="k">Elasticidad (valor absoluto)</div>
            <div class="v">{{ num(a.e, 2) }}</div>
            <div class="s">{{ a.kind }}</div>
          </div>
          <div class="kpi" [class.good]="a.rev > 0.0005" [class.bad]="a.rev < -0.0005">
            <div class="k">Facturación</div>
            <div class="v">{{ a.rev >= 0 ? '+' : '' }}{{ pct(a.rev) }}</div>
            <div class="s">{{ money(p1() * q1(), 2) }} → {{ money(p2() * q2(), 2) }}</div>
          </div>
        </div>
      } @else {
        <div class="status warn">Cargá precios y cantidades positivos, con el precio final distinto del inicial.</div>
      }
      <div class="presets">
        <button class="ctl" (click)="load(2, 7, 2.5, 4)">Helados: $2 → $2,50</button>
        <button class="ctl" (click)="load(80, 50, 100, 40)">Ejercicio C03: $80 → $100</button>
        <button class="ctl" (click)="load(100, 100, 115, 94)">+15% de precio, −6% de cantidad</button>
      </div>
    </div>
  `,
  styles: `
    .two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .rev { fill: rgba(255, 213, 79, 0.16); stroke: #ffd54f; stroke-width: 1; stroke-dasharray: 4 3; }
    .revt { fill: #ffd54f; }
    .dl { stroke-width: 3; stroke-linecap: round; }
    .dl.el { stroke: #ef5350; }
    .dl.inel { stroke: #58a6ff; }
    .elt { fill: #ef9a9a; }
    .inelt { fill: #79c0ff; }
    .mid { fill: #ffd54f; }
    .pt { fill: #7ee787; stroke: #0d1117; stroke-width: 2; }
    .it { fill: none; stroke: #ffd54f; stroke-width: 3; }
    .sub { font-weight: 700; color: #fff; margin: 20px 0 10px; padding-top: 16px; border-top: 1px solid var(--border); }
    .presets { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
    @media (max-width: 720px) { .two { grid-template-columns: 1fr; } }
  `,
})
export class ElasticityDetail {
  readonly w = W;
  readonly h = H;
  readonly x0 = X0;
  readonly x1 = X1;
  readonly y0 = Y0;
  readonly y1 = Y1;
  readonly money = money;
  readonly num = num;
  readonly pct = pct;
  readonly val = val;

  readonly p = signal(7);
  readonly q = computed(() => 100 - 10 * this.p());
  readonly it = computed(() => this.p() * this.q());
  /** elasticidad punto: (P/Q) · |dQ/dP| */
  readonly ep = computed(() => (10 * this.p()) / this.q());
  readonly kind = computed(() => kindOf(this.ep()));

  // panel A: cantidad (x) contra precio (y)
  ax(qv: number): number {
    return X0 + (qv / 100) * (X1 - X0);
  }
  ay(pv: number): number {
    return Y0 - (pv / 10.5) * (Y0 - Y1);
  }
  // panel B: precio (x) contra facturación (y)
  bx(pv: number): number {
    return X0 + (pv / 10) * (X1 - X0);
  }
  by(v: number): number {
    return Y0 - (v / 285) * (Y0 - Y1);
  }

  readonly itCurve = Array.from({ length: 41 }, (_, i) => {
    const pv = i / 4;
    return this.bx(pv) + ',' + this.by(pv * (100 - 10 * pv));
  }).join(' ');

  readonly verdict = computed(() => {
    const e = this.ep();
    if (e > 1.01) {
      return '<strong>Tramo elástico (Ep = ' + num(e, 2) + ').</strong> La cantidad reacciona más que el precio: si subís el precio, la facturación <strong>cae</strong>. Acá conviene <strong>bajarlo</strong> para facturar más.';
    }
    if (e < 0.99) {
      return '<strong>Tramo inelástico (Ep = ' + num(e, 2) + ').</strong> La cantidad reacciona menos que el precio: si subís el precio, la facturación <strong>sube</strong>.';
    }
    return '<strong>Elasticidad unitaria.</strong> Estás en el máximo de facturación: mover el precio para cualquier lado la hace caer.';
  });

  /* ---- calculadora arco ---- */
  readonly p1 = signal(2);
  readonly q1 = signal(7);
  readonly p2 = signal(2.5);
  readonly q2 = signal(4);

  readonly arc = computed(() => {
    const p1 = this.p1();
    const p2 = this.p2();
    const q1 = this.q1();
    const q2 = this.q2();
    if (p1 <= 0 || p2 <= 0 || q1 < 0 || q2 < 0 || q1 + q2 === 0 || p1 === p2) return null;
    const dq = (q2 - q1) / ((q1 + q2) / 2);
    const dp = (p2 - p1) / ((p1 + p2) / 2);
    const e = Math.abs(dq / dp);
    return { dq, dp, e, kind: kindOf(e), rev: q1 > 0 ? (p2 * q2) / (p1 * q1) - 1 : 0 };
  });

  load(p1: number, q1: number, p2: number, q2: number): void {
    this.p1.set(p1);
    this.q1.set(q1);
    this.p2.set(p2);
    this.q2.set(q2);
  }
}
