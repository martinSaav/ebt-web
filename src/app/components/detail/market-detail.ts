import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { money, num, val } from './fmt';

/*
 * Mercado de helados de la clase: QD = 19 − 6P, QO = 6P − 5 (equilibrio en
 * P = $2, Q = 7). Se desplazan las curvas y se puede fijar un precio máximo
 * o mínimo para ver escasez y excedente.
 */

const W = 640;
const H = 400;
const X0 = 58;
const X1 = 620;
const Y0 = 352;
const Y1 = 18;
const QMAX = 26;
const PMAX = 4.5;

type Ctrl = 'none' | 'max' | 'min';

/** tramo visible de la recta Q = a + b·P dentro del gráfico: [[q, p], [q, p]] */
function clip(a: number, b: number): [number, number][] {
  let lo = 0;
  let hi = PMAX;
  const pAt0 = -a / b;
  const pAtMax = (QMAX - a) / b;
  lo = Math.max(lo, Math.min(pAt0, pAtMax));
  hi = Math.min(hi, Math.max(pAt0, pAtMax));
  return [
    [a + b * lo, lo],
    [a + b * hi, hi],
  ];
}

@Component({
  selector: 'app-market-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">🍦 Mercado de helados: mover las curvas y fijar precios</div>
          <div class="caption">Parte del equilibrio de la clase (P = $2, Q = 7). Desplazá la demanda o la oferta y mirá qué pasa.</div>
        </div>
        <button class="ctl" (click)="reset()">↺ Volver al inicio</button>
      </div>

      <div class="presets">
        <button class="ctl" (click)="preset(6, 0)">☀️ Verano caluroso</button>
        <button class="ctl" (click)="preset(-4, 0)">🥶 Ola polar</button>
        <button class="ctl" (click)="preset(0, -4)">💼 Suben los sueldos</button>
        <button class="ctl" (click)="preset(0, 4)">🤖 Automatización</button>
      </div>

      <div class="ctlbar">
        <label class="sld">
          <span>Demanda: <b>{{ shiftLabel(d()) }}</b></span>
          <input type="range" min="-6" max="6" step="1" [value]="d()" (input)="d.set(val($event))" />
        </label>
        <label class="sld">
          <span>Oferta: <b>{{ shiftLabel(s()) }}</b></span>
          <input type="range" min="-6" max="6" step="1" [value]="s()" (input)="s.set(val($event))" />
        </label>
        <div class="sld">
          <span>Precio regulado: <b>{{ ctrl() === 'none' ? 'no hay' : money(pc(), 2) }}</b></span>
          <div class="seg">
            <button [class.on]="ctrl() === 'none'" (click)="ctrl.set('none')">Libre</button>
            <button [class.on]="ctrl() === 'max'" (click)="setCtrl('max')">Máximo</button>
            <button [class.on]="ctrl() === 'min'" (click)="setCtrl('min')">Mínimo</button>
          </div>
          @if (ctrl() !== 'none') {
            <input type="range" min="0.5" max="3.5" step="0.1" [value]="pc()" (input)="pc.set(val($event))" />
          }
        </div>
      </div>

      <svg class="chart" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
        @for (t of qTicks; track t) {
          <line [attr.x1]="sx(t)" [attr.y1]="y0" [attr.x2]="sx(t)" [attr.y2]="y1" class="grid" />
          <text [attr.x]="sx(t)" [attr.y]="y0 + 16" text-anchor="middle" class="tick">{{ t }}</text>
        }
        @for (t of pTicks; track t) {
          <line [attr.x1]="x0" [attr.y1]="sy(t)" [attr.x2]="x1" [attr.y2]="sy(t)" class="grid" />
          <text [attr.x]="x0 - 8" [attr.y]="sy(t) + 4" text-anchor="end" class="tick">{{ '$' + t }}</text>
        }
        <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x1" [attr.y2]="y0" class="ax" />
        <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x0" [attr.y2]="y1" class="ax" />
        <text [attr.x]="(x0 + x1) / 2" [attr.y]="h - 8" text-anchor="middle" class="axl">Cantidad (helados)</text>
        <text [attr.x]="20" [attr.y]="(y0 + y1) / 2" text-anchor="middle" class="axl" [attr.transform]="'rotate(-90 20 ' + (y0 + y1) / 2 + ')'">Precio</text>

        <!-- excedentes, solo si el mercado está libre o el control no es operativo -->
        @if (!operative()) {
          <polygon [attr.points]="ecPoly()" class="ec" />
          <polygon [attr.points]="epPoly()" class="ep" />
        }

        <!-- curvas originales, punteadas -->
        @if (d() !== 0) {
          <line [attr.x1]="base.d[0]" [attr.y1]="base.d[1]" [attr.x2]="base.d[2]" [attr.y2]="base.d[3]" class="ghost dem" />
        }
        @if (s() !== 0) {
          <line [attr.x1]="base.s[0]" [attr.y1]="base.s[1]" [attr.x2]="base.s[2]" [attr.y2]="base.s[3]" class="ghost sup" />
        }
        @if (d() !== 0 || s() !== 0) {
          <circle [attr.cx]="sx(7)" [attr.cy]="sy(2)" r="5" class="eq0" />
        }

        <line [attr.x1]="dLine()[0]" [attr.y1]="dLine()[1]" [attr.x2]="dLine()[2]" [attr.y2]="dLine()[3]" class="curve dem" />
        <line [attr.x1]="sLine()[0]" [attr.y1]="sLine()[1]" [attr.x2]="sLine()[2]" [attr.y2]="sLine()[3]" class="curve sup" />
        <text [attr.x]="dLine()[0] + 6" [attr.y]="dLine()[1] - 8" class="lab demt">D</text>
        <text [attr.x]="sLine()[2] - 8" [attr.y]="sLine()[3] + 16" text-anchor="end" class="lab supt">O</text>

        <!-- precio regulado -->
        @if (ctrl() !== 'none') {
          <line [attr.x1]="x0" [attr.y1]="sy(pc())" [attr.x2]="x1" [attr.y2]="sy(pc())" class="pline" [class.off]="!operative()" />
          <text [attr.x]="x1 - 6" [attr.y]="sy(pc()) - 6" text-anchor="end" class="lab plab">{{ ctrl() === 'max' ? 'precio máximo' : 'precio mínimo' }}</text>
          @if (operative()) {
            <line [attr.x1]="sx(gapFrom())" [attr.y1]="sy(pc())" [attr.x2]="sx(gapTo())" [attr.y2]="sy(pc())" class="gap" />
            <circle [attr.cx]="sx(qd())" [attr.cy]="sy(pc())" r="5" class="pt dem" />
            <circle [attr.cx]="sx(qs())" [attr.cy]="sy(pc())" r="5" class="pt sup" />
            <text [attr.x]="sx((gapFrom() + gapTo()) / 2)" [attr.y]="sy(pc()) + 18" text-anchor="middle" class="lab gapl">{{ ctrl() === 'max' ? 'escasez' : 'excedente' }}</text>
          }
        }

        <!-- equilibrio -->
        <line [attr.x1]="sx(eqQ())" [attr.y1]="y0" [attr.x2]="sx(eqQ())" [attr.y2]="sy(eqP())" class="guide" />
        <line [attr.x1]="x0" [attr.y1]="sy(eqP())" [attr.x2]="sx(eqQ())" [attr.y2]="sy(eqP())" class="guide" />
        <circle [attr.cx]="sx(eqQ())" [attr.cy]="sy(eqP())" r="7" class="eq" [class.dim]="operative()" />
      </svg>

      <div class="legend">
        <span><i style="background:#58a6ff"></i> demanda</span>
        <span><i style="background:#f0883e"></i> oferta</span>
        <span><i style="background:rgba(88,166,255,.35);height:10px"></i> excedente del consumidor</span>
        <span><i style="background:rgba(240,136,62,.35);height:10px"></i> excedente del productor</span>
        <span><i style="background:#6b7695"></i> curvas originales</span>
      </div>

      <div class="kpis">
        <div class="kpi info">
          <div class="k">Precio de equilibrio</div>
          <div class="v">{{ money(eqP(), 2) }} {{ arrow(eqP(), 2) }}</div>
          <div class="s">Antes: $2,00</div>
        </div>
        <div class="kpi info">
          <div class="k">Cantidad de equilibrio</div>
          <div class="v">{{ num(eqQ(), 1) }} {{ arrow(eqQ(), 7) }}</div>
          <div class="s">Antes: 7</div>
        </div>
        @if (operative()) {
          <div class="kpi bad">
            <div class="k">{{ ctrl() === 'max' ? 'Escasez' : 'Excedente' }}</div>
            <div class="v">{{ num(gapTo() - gapFrom(), 1) }}</div>
            <div class="s">Piden {{ num(qd(), 1) }}, ofrecen {{ num(qs(), 1) }}</div>
          </div>
          <div class="kpi warn">
            <div class="k">Se comercia</div>
            <div class="v">{{ num(traded(), 1) }}</div>
            <div class="s">La menor de las dos cantidades</div>
          </div>
        } @else {
          <div class="kpi">
            <div class="k">Excedente del consumidor</div>
            <div class="v">{{ money(ec(), 2) }}</div>
            <div class="s">Triángulo entre la demanda y el precio</div>
          </div>
          <div class="kpi">
            <div class="k">Excedente del productor</div>
            <div class="v">{{ money(ep(), 2) }}</div>
            <div class="s">Área entre el precio y la oferta</div>
          </div>
        }
      </div>

      <div class="status" [class.bad]="operative()" [class.warn]="ctrl() !== 'none' && !operative()">
        <span [innerHTML]="verdict()"></span>
      </div>
    </div>
  `,
  styles: `
    .presets { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
    .sld .seg { align-self: flex-start; }
    .curve { stroke-width: 3; stroke-linecap: round; }
    .dem { stroke: #58a6ff; }
    .sup { stroke: #f0883e; }
    .ghost { stroke-width: 1.5; stroke-dasharray: 6 5; opacity: 0.55; }
    .demt { fill: #58a6ff; font-size: 15px; }
    .supt { fill: #f0883e; font-size: 15px; }
    .ec { fill: rgba(88, 166, 255, 0.2); }
    .ep { fill: rgba(240, 136, 62, 0.2); }
    .eq { fill: #7ee787; stroke: #0d1117; stroke-width: 2; }
    .eq.dim { fill: #171e2e; stroke: #7ee787; stroke-dasharray: 3 3; }
    .eq0 { fill: none; stroke: #6b7695; stroke-width: 1.5; stroke-dasharray: 3 3; }
    .pline { stroke: #ef5350; stroke-width: 2; }
    .pline.off { stroke: #6b7695; stroke-dasharray: 5 5; }
    .plab { fill: #ef9a9a; }
    .gap { stroke: #ef5350; stroke-width: 7; opacity: 0.55; stroke-linecap: round; }
    .gapl { fill: #ef9a9a; }
    .pt { stroke: #0d1117; stroke-width: 2; }
    .pt.dem { fill: #58a6ff; }
    .pt.sup { fill: #f0883e; }
  `,
})
export class MarketDetail {
  readonly w = W;
  readonly h = H;
  readonly x0 = X0;
  readonly x1 = X1;
  readonly y0 = Y0;
  readonly y1 = Y1;
  readonly qTicks = [0, 5, 10, 15, 20, 25];
  readonly pTicks = [1, 2, 3, 4];
  readonly money = money;
  readonly num = num;
  readonly val = val;

  /** desplazamientos horizontales de cada curva, en helados */
  readonly d = signal(0);
  readonly s = signal(0);
  readonly ctrl = signal<Ctrl>('none');
  readonly pc = signal(1.5);

  sx(q: number): number {
    return X0 + (q / QMAX) * (X1 - X0);
  }
  sy(p: number): number {
    return Y0 - (p / PMAX) * (Y0 - Y1);
  }

  private seg(a: number, b: number): number[] {
    const [[qa, pa], [qb, pb]] = clip(a, b);
    return [this.sx(qa), this.sy(pa), this.sx(qb), this.sy(pb)];
  }

  readonly base = { d: this.seg(19, -6), s: this.seg(-5, 6) };
  readonly dLine = computed(() => this.seg(19 + this.d(), -6));
  readonly sLine = computed(() => this.seg(-5 + this.s(), 6));

  readonly eqP = computed(() => (24 + this.d() - this.s()) / 12);
  readonly eqQ = computed(() => 6 * this.eqP() - 5 + this.s());

  /** cantidades al precio regulado */
  readonly qd = computed(() => Math.max(0, 19 + this.d() - 6 * this.pc()));
  readonly qs = computed(() => Math.max(0, 6 * this.pc() - 5 + this.s()));

  /** el control solo muerde si el máximo está por debajo del equilibrio, o el mínimo por encima */
  readonly operative = computed(() => {
    const c = this.ctrl();
    if (c === 'max') return this.pc() < this.eqP() - 1e-9;
    if (c === 'min') return this.pc() > this.eqP() + 1e-9;
    return false;
  });
  readonly gapFrom = computed(() => Math.min(this.qd(), this.qs()));
  readonly gapTo = computed(() => Math.max(this.qd(), this.qs()));
  readonly traded = computed(() => this.gapFrom());

  /** ordenada al origen de la demanda y de la oferta (precio con Q = 0) */
  private readonly pd0 = computed(() => (19 + this.d()) / 6);
  private readonly ps0 = computed(() => (5 - this.s()) / 6);

  readonly ec = computed(() => 0.5 * this.eqQ() * (this.pd0() - this.eqP()));
  readonly ep = computed(() => {
    const p0 = this.ps0();
    // si la oferta arranca en el eje de cantidades, el área es un trapecio
    return p0 >= 0 ? 0.5 * this.eqQ() * (this.eqP() - p0) : 0.5 * this.eqP() * (this.eqQ() + (this.s() - 5));
  });

  readonly ecPoly = computed(() => this.poly([[0, this.pd0()], [0, this.eqP()], [this.eqQ(), this.eqP()]]));
  readonly epPoly = computed(() => {
    const p0 = this.ps0();
    const pts: [number, number][] = p0 >= 0 ? [[0, p0], [0, this.eqP()], [this.eqQ(), this.eqP()]] : [[0, 0], [0, this.eqP()], [this.eqQ(), this.eqP()], [this.s() - 5, 0]];
    return this.poly(pts);
  });

  private poly(pts: [number, number][]): string {
    return pts.map(([q, p]) => this.sx(q) + ',' + this.sy(p)).join(' ');
  }

  shiftLabel(v: number): string {
    if (v === 0) return 'sin cambios';
    return (v > 0 ? '→ derecha' : '← izquierda') + ' (' + Math.abs(v) + ')';
  }

  arrow(now: number, before: number): string {
    if (Math.abs(now - before) < 1e-9) return '';
    return now > before ? '▲' : '▼';
  }

  preset(d: number, s: number): void {
    this.d.set(d);
    this.s.set(s);
    this.ctrl.set('none');
  }

  setCtrl(c: Ctrl): void {
    this.ctrl.set(c);
    // arranca en un valor que muerda, para que se vea el efecto
    const eq = this.eqP();
    this.pc.set(Math.round((c === 'max' ? Math.max(0.5, eq - 0.5) : Math.min(3.5, eq + 0.5)) * 10) / 10);
  }

  reset(): void {
    this.preset(0, 0);
  }

  private word(now: number, before: number): string {
    if (Math.abs(now - before) < 1e-9) return 'quedó igual';
    return now > before ? 'subió' : 'bajó';
  }

  readonly verdict = computed(() => {
    const c = this.ctrl();
    if (c !== 'none') {
      const eq = money(this.eqP(), 2);
      if (!this.operative()) {
        return c === 'max'
          ? '<strong>El precio máximo no es operativo:</strong> está en ' + money(this.pc(), 2) + ', por encima del equilibrio (' + eq + '). El mercado sigue en su equilibrio como si no existiera. Un máximo solo muerde <strong>por debajo</strong>.'
          : '<strong>El precio mínimo no es operativo:</strong> está en ' + money(this.pc(), 2) + ', por debajo del equilibrio (' + eq + '). El mercado sigue en su equilibrio. Un mínimo solo muerde <strong>por encima</strong>.';
      }
      const gap = num(this.gapTo() - this.gapFrom(), 1);
      return c === 'max'
        ? '<strong>Precio máximo por debajo del equilibrio → escasez.</strong> A ' + money(this.pc(), 2) + ' se piden ' + num(this.qd(), 1) + ' helados pero solo se ofrecen ' + num(this.qs(), 1) + ': faltan <strong>' + gap + '</strong>. Se comercia la menor cantidad y se pierde parte del excedente total. Es el caso de los alquileres regulados y las tarifas congeladas.'
        : '<strong>Precio mínimo por encima del equilibrio → excedente.</strong> A ' + money(this.pc(), 2) + ' se ofrecen ' + num(this.qs(), 1) + ' helados pero solo se piden ' + num(this.qd(), 1) + ': sobran <strong>' + gap + '</strong>. Es el caso del salario mínimo y los precios sostén.';
    }

    const d = this.d();
    const s = this.s();
    if (d === 0 && s === 0) {
      return 'Equilibrio de partida: <strong>QD = 19 − 6P</strong> y <strong>QO = 6P − 5</strong> se cruzan en <strong>P = $2 y Q = 7</strong>. Nadie decide ese precio: sale del cruce.';
    }
    const p = this.word(this.eqP(), 2);
    const q = this.word(this.eqQ(), 7);
    if (d !== 0 && s !== 0) {
      return 'Se movieron <strong>las dos curvas</strong>. Acá el precio ' + p + ' y la cantidad ' + q + ', pero en general una de las dos variables queda <strong>indeterminada</strong>: depende de cuál curva se movió más.';
    }
    if (d !== 0) {
      return d > 0
        ? '<strong>Aumenta la demanda</strong> (la curva se desplaza a la derecha): <strong>sube el precio y sube la cantidad</strong>. Lo causa más ingreso, un sustituto más caro, un complementario más barato o gustos a favor.'
        : '<strong>Cae la demanda</strong> (la curva se desplaza a la izquierda): <strong>baja el precio y baja la cantidad</strong>.';
    }
    return s > 0
      ? '<strong>Aumenta la oferta</strong> (la curva se desplaza a la derecha): <strong>baja el precio y sube la cantidad</strong>. Lo causa mejor tecnología, factores más baratos o más empresas.'
      : '<strong>Cae la oferta</strong> (la curva se desplaza a la izquierda): <strong>sube el precio y baja la cantidad</strong>. Es lo que pasa cuando se encarece un factor, como los sueldos.';
  });
}
