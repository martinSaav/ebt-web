import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { money, num, pct, val, short } from './fmt';

/*
 * Punto de equilibrio con el ejemplo de la clase (app SaaS: USD 10.000 de
 * costo fijo, USD 10 por usuario, USD 2 de costo variable → 1.250 usuarios).
 * También muestra la diferencia entre rentabilidad (sobre costos) y margen
 * (sobre ventas).
 */

const W = 640;
const H = 330;
const X0 = 70;
const X1 = 622;
const Y0 = 286;
const Y1 = 18;
const QMAX = 5000;

@Component({
  selector: 'app-breakeven-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">📊 Punto de equilibrio: ¿cuántos usuarios hacen falta?</div>
          <div class="caption">La app SaaS de la clase. Mové los costos, el precio y las ventas.</div>
        </div>
        <button class="ctl" (click)="reset()">↺ Ejemplo de la clase</button>
      </div>

      <div class="ctlbar">
        <label class="sld">
          <span>Costos fijos: <b>{{ money(cf()) }}</b></span>
          <input type="range" min="0" max="40000" step="500" [value]="cf()" (input)="cf.set(val($event))" />
        </label>
        <label class="sld">
          <span>Precio por usuario: <b>{{ money(p(), 2) }}</b></span>
          <input type="range" min="1" max="30" step="0.5" [value]="p()" (input)="p.set(val($event))" />
        </label>
        <label class="sld">
          <span>Costo variable por usuario: <b>{{ money(cv(), 2) }}</b></span>
          <input type="range" min="0" max="20" step="0.5" [value]="cv()" (input)="cv.set(val($event))" />
        </label>
        <label class="sld">
          <span>Usuarios que pagan: <b>{{ num(q(), 0) }}</b></span>
          <input type="range" min="0" [max]="qmax" step="50" [value]="q()" (input)="q.set(val($event))" />
        </label>
      </div>

      <svg class="chart" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
        @for (t of yTicks(); track t) {
          <line [attr.x1]="x0" [attr.y1]="sy(t)" [attr.x2]="x1" [attr.y2]="sy(t)" class="grid" />
          <text [attr.x]="x0 - 8" [attr.y]="sy(t) + 4" text-anchor="end" class="tick">{{ short(t) }}</text>
        }
        @for (t of [0, 1000, 2000, 3000, 4000, 5000]; track t) {
          <text [attr.x]="sx(t)" [attr.y]="y0 + 16" text-anchor="middle" class="tick">{{ num(t, 0) }}</text>
        }
        <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x1" [attr.y2]="y0" class="ax" />
        <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x0" [attr.y2]="y1" class="ax" />
        <text [attr.x]="(x0 + x1) / 2" [attr.y]="h - 8" text-anchor="middle" class="axl">Usuarios</text>

        <!-- pérdida antes del equilibrio, ganancia después -->
        @if (pe() !== null) {
          <polygon [attr.points]="lossPoly()" class="loss" />
          <polygon [attr.points]="gainPoly()" class="gain" />
        }

        <line [attr.x1]="sx(0)" [attr.y1]="sy(cf())" [attr.x2]="sx(qmax)" [attr.y2]="sy(cf())" class="fixed" />
        <line [attr.x1]="sx(0)" [attr.y1]="sy(cf())" [attr.x2]="sx(qmax)" [attr.y2]="sy(cost(qmax))" class="costl" />
        <line [attr.x1]="sx(0)" [attr.y1]="sy(0)" [attr.x2]="sx(qmax)" [attr.y2]="sy(rev(qmax))" class="revl" />

        @if (peIn()) {
          <line [attr.x1]="sx(pe()!)" [attr.y1]="y0" [attr.x2]="sx(pe()!)" [attr.y2]="sy(rev(pe()!))" class="guide" />
          <circle [attr.cx]="sx(pe()!)" [attr.cy]="sy(rev(pe()!))" r="6" class="pept" />
          <text [attr.x]="sx(pe()!) + 9" [attr.y]="sy(rev(pe()!)) + 16" class="lab pel">equilibrio: {{ num(pe()!, 0) }}</text>
        }

        <!-- ventas elegidas: la distancia entre las dos rectas es la ganancia o la pérdida -->
        <line [attr.x1]="sx(q())" [attr.y1]="sy(rev(q()))" [attr.x2]="sx(q())" [attr.y2]="sy(cost(q()))" class="gapl" [class.neg]="profit() < 0" />
        <circle [attr.cx]="sx(q())" [attr.cy]="sy(rev(q()))" r="5" class="pt r" />
        <circle [attr.cx]="sx(q())" [attr.cy]="sy(cost(q()))" r="5" class="pt c" />
      </svg>

      <div class="legend">
        <span><i style="background:#34d399"></i> ingresos = precio × usuarios</span>
        <span><i style="background:#ef5350"></i> costos totales = fijos + variables</span>
        <span><i style="background:#6b7695"></i> costos fijos</span>
      </div>

      <div class="kpis">
        <div class="kpi warn">
          <div class="k">Punto de equilibrio</div>
          <div class="v">{{ pe() === null ? 'No existe' : num(pe()!, 0) + ' usuarios' }}</div>
          <div class="s">CF / (precio − costo variable) = {{ money(cf()) }} / {{ money(p() - cv(), 2) }}</div>
        </div>
        <div class="kpi" [class.good]="profit() > 0" [class.bad]="profit() < 0">
          <div class="k">{{ profit() >= 0 ? 'Ganancia' : 'Pérdida' }} con {{ num(q(), 0) }} usuarios</div>
          <div class="v">{{ money(profit()) }}</div>
          <div class="s">{{ money(rev(q())) }} − {{ money(cost(q())) }}</div>
        </div>
        <div class="kpi info">
          <div class="k">Rentabilidad (sobre costos)</div>
          <div class="v">{{ cost(q()) > 0 ? pct(profit() / cost(q())) : '—' }}</div>
          <div class="s">Ganancia / costos totales</div>
        </div>
        <div class="kpi info">
          <div class="k">Margen (sobre ventas)</div>
          <div class="v">{{ rev(q()) > 0 ? pct(profit() / rev(q())) : '—' }}</div>
          <div class="s">Ganancia / ingresos</div>
        </div>
      </div>

      <div class="status" [class.good]="profit() > 0" [class.bad]="profit() < 0 || pe() === null">
        <span [innerHTML]="text()"></span>
      </div>
    </div>
  `,
  styles: `
    .revl { stroke: #34d399; stroke-width: 3; }
    .costl { stroke: #ef5350; stroke-width: 3; }
    .fixed { stroke: #6b7695; stroke-width: 1.5; stroke-dasharray: 6 5; }
    .loss { fill: rgba(239, 83, 80, 0.13); }
    .gain { fill: rgba(52, 211, 153, 0.13); }
    .pept { fill: #ffd54f; stroke: #0d1117; stroke-width: 2; }
    .pel { fill: #ffd54f; }
    .gapl { stroke: #7ee787; stroke-width: 4; stroke-linecap: round; }
    .gapl.neg { stroke: #ef9a9a; }
    .pt { stroke: #0d1117; stroke-width: 2; }
    .pt.r { fill: #34d399; }
    .pt.c { fill: #ef5350; }
  `,
})
export class BreakevenDetail {
  readonly w = W;
  readonly h = H;
  readonly x0 = X0;
  readonly x1 = X1;
  readonly y0 = Y0;
  readonly y1 = Y1;
  readonly qmax = QMAX;
  readonly money = money;
  readonly short = short;
  readonly num = num;
  readonly pct = pct;
  readonly val = val;

  readonly cf = signal(10000);
  readonly p = signal(10);
  readonly cv = signal(2);
  readonly q = signal(2000);

  rev(q: number): number {
    return this.p() * q;
  }
  cost(q: number): number {
    return this.cf() + this.cv() * q;
  }

  /** null cuando el precio no cubre el costo variable: no hay equilibrio posible */
  readonly pe = computed(() => (this.p() > this.cv() ? this.cf() / (this.p() - this.cv()) : null));
  readonly peIn = computed(() => this.pe() !== null && this.pe()! <= QMAX);
  readonly profit = computed(() => this.rev(this.q()) - this.cost(this.q()));

  private readonly ymax = computed(() => Math.max(this.rev(QMAX), this.cost(QMAX), 1000) * 1.05);
  readonly yTicks = computed(() => {
    const raw = this.ymax() / 4;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
    const out: number[] = [];
    for (let t = 0; t <= this.ymax(); t += step) out.push(t);
    return out;
  });

  sx(q: number): number {
    return X0 + (q / QMAX) * (X1 - X0);
  }
  sy(v: number): number {
    return Y0 - (v / this.ymax()) * (Y0 - Y1);
  }

  private poly(pts: [number, number][]): string {
    return pts.map(([q, v]) => this.sx(q) + ',' + this.sy(v)).join(' ');
  }
  readonly lossPoly = computed(() => {
    const e = Math.min(this.pe() ?? QMAX, QMAX);
    return this.poly([[0, 0], [0, this.cf()], [e, this.cost(e)], [e, this.rev(e)]]);
  });
  readonly gainPoly = computed(() => {
    const e = this.pe();
    if (e === null || e >= QMAX) return '';
    return this.poly([[e, this.rev(e)], [QMAX, this.rev(QMAX)], [QMAX, this.cost(QMAX)]]);
  });

  reset(): void {
    this.cf.set(10000);
    this.p.set(10);
    this.cv.set(2);
    this.q.set(2000);
  }

  readonly text = computed(() => {
    const e = this.pe();
    if (e === null) {
      return '<strong>No hay punto de equilibrio:</strong> el precio no cubre el costo variable, así que cada usuario nuevo <strong>agranda</strong> la pérdida. Vender más no lo arregla.';
    }
    const pr = this.profit();
    const c = this.cost(this.q());
    const r = this.rev(this.q());
    const head = 'Cada usuario deja <strong>' + money(this.p() - this.cv(), 2) + '</strong> para cubrir los costos fijos, así que hacen falta <strong>' + num(e, 0) + ' usuarios</strong> para no perder. ';
    if (pr > 0 && r > 0 && c > 0) {
      return head + 'Con ' + num(this.q(), 0) + ' ganás ' + money(pr) + ': eso es una <strong>rentabilidad de ' + pct(pr / c) + '</strong> (sobre los costos) pero un <strong>margen de ' + pct(pr / r) + '</strong> (sobre las ventas). Mismos números, dos indicadores distintos.';
    }
    if (pr < 0) {
      return head + 'Con ' + num(this.q(), 0) + ' todavía estás <strong>' + num(e - this.q(), 0) + ' usuarios por debajo</strong>: vender mucho no es lo mismo que ser rentable.';
    }
    return head + 'Estás justo en el equilibrio: ni ganás ni perdés.';
  });
}
