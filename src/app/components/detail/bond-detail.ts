import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { money, num, pct, val } from './fmt';

/*
 * Valuación de un bono (precio y duration) y de una acción (Gordon y PER),
 * con las fórmulas de la clase.
 */

const W = 640;
const H = 240;
const X0 = 20;
const X1 = 620;
const Y0 = 196;
const Y1 = 34;

@Component({
  selector: 'app-bond-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">{{ tab() === 'bono' ? '🧾 ¿Cuánto vale este bono?' : '📊 ¿Cuánto vale esta acción?' }}</div>
          <div class="caption">
            {{ tab() === 'bono' ? 'El precio es el valor presente de los cupones más el del valor nominal.' : 'Dos caminos: los dividendos futuros (Gordon) o una empresa comparable (PER).' }}
          </div>
        </div>
        <div class="seg">
          <button [class.on]="tab() === 'bono'" (click)="tab.set('bono')">Bono</button>
          <button [class.on]="tab() === 'accion'" (click)="tab.set('accion')">Acción</button>
        </div>
      </div>

      @if (tab() === 'bono') {
        <div class="ctlbar">
          <label class="fld">
            <span>Valor nominal (VN)</span>
            <input type="number" min="1" step="100" [value]="vn()" (input)="vn.set(val($event))" />
          </label>
          <label class="sld">
            <span>Tasa cupón (TC): <b>{{ num(tc(), 1) }}%</b></span>
            <input type="range" min="0" max="25" step="0.5" [value]="tc()" (input)="tc.set(val($event))" />
          </label>
          <label class="sld">
            <span>Going rate (i): <b>{{ num(gr(), 1) }}%</b></span>
            <input type="range" min="0.5" max="25" step="0.5" [value]="gr()" (input)="gr.set(val($event))" />
          </label>
          <label class="sld">
            <span>Años al vencimiento: <b>{{ years() }}</b></span>
            <input type="range" min="1" max="15" step="1" [value]="years()" (input)="years.set(val($event))" />
          </label>
        </div>

        <svg class="chart" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
          <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x1" [attr.y2]="y0" class="ax" />
          @for (b of bars(); track b.t) {
            <rect [attr.x]="b.x" [attr.y]="b.yF" [attr.width]="b.w" [attr.height]="b.hF" class="nom" />
            <rect [attr.x]="b.x" [attr.y]="b.yP" [attr.width]="b.w" [attr.height]="b.hP" class="pv" />
            <text [attr.x]="b.x + b.w / 2" [attr.y]="y0 + 15" text-anchor="middle" class="tick">{{ b.t }}</text>
          }
          <!-- baricentro de los flujos descontados -->
          <polygon [attr.points]="durMark()" class="dur" />
          <text [attr.x]="durX()" [attr.y]="17" text-anchor="middle" class="lab durl">duration {{ num(duration(), 2) }}</text>
          <text [attr.x]="(x0 + x1) / 2" [attr.y]="h - 5" text-anchor="middle" class="axl">Año</text>
        </svg>
        <div class="legend">
          <span><i style="background:#3d4a6b;height:10px"></i> flujo prometido</span>
          <span><i style="background:#d2a8ff;height:10px"></i> su valor hoy (descontado)</span>
          <span><i style="background:#ffd54f;height:10px"></i> baricentro: la duration</span>
        </div>

        <div class="kpis">
          <div class="kpi info">
            <div class="k">Cupón por año</div>
            <div class="v">{{ money(coupon(), 2) }}</div>
            <div class="s">TC × VN</div>
          </div>
          <div class="kpi" [class.good]="rel() === 'sobre'" [class.bad]="rel() === 'bajo'" [class.warn]="rel() === 'par'">
            <div class="k">Precio (P₀)</div>
            <div class="v">{{ money(price(), 2) }}</div>
            <div class="s">{{ relText() }}</div>
          </div>
          <div class="kpi warn">
            <div class="k">Duration</div>
            <div class="v">{{ num(duration(), 2) }} años</div>
            <div class="s">Σ t · F<sub>t</sub> / P₀, con flujos descontados</div>
          </div>
        </div>

        <div class="status">
          <span [innerHTML]="bondText()"></span>
        </div>
      } @else {
        <div class="sub first">Modelo de Gordon: P₀ = D₁ / (r − g)</div>
        <div class="ctlbar">
          <label class="fld">
            <span>Dividendo esperado D₁ ($)</span>
            <input type="number" min="0" step="1" [value]="d1()" (input)="d1.set(val($event))" />
          </label>
          <label class="sld">
            <span>Tasa requerida (r): <b>{{ num(rs(), 1) }}%</b></span>
            <input type="range" min="1" max="40" step="0.5" [value]="rs()" (input)="rs.set(val($event))" />
          </label>
          <label class="sld">
            <span>Crecimiento del dividendo (g): <b>{{ num(g(), 1) }}%</b></span>
            <input type="range" min="0" max="30" step="0.5" [value]="g()" (input)="g.set(val($event))" />
          </label>
        </div>
        <div class="kpis">
          <div class="kpi" [class.good]="gordon() !== null" [class.bad]="gordon() === null">
            <div class="k">Precio por Gordon</div>
            <div class="v">{{ gordon() === null ? 'No aplica' : money(gordon()!, 2) }}</div>
            <div class="s">{{ gordon() === null ? 'Hace falta r > g' : num(d1(), 2) + ' / (' + num(rs(), 1) + '% − ' + num(g(), 1) + '%)' }}</div>
          </div>
        </div>
        <div class="status" [class.bad]="gordon() === null">
          @if (gordon() === null) {
            Con <strong>g ≥ r</strong> la fórmula deja de servir: los dividendos crecerían más rápido de lo que se los descuenta y el precio daría infinito.
          } @else {
            Es una <strong>perpetuidad con crecimiento</strong>. Cuanto más cerca está g de r, más vale la acción: probá acercarlos y mirá cómo se dispara
            el precio. Por eso las expectativas de crecimiento pesan tanto en una acción.
          }
        </div>

        <div class="sub">Por comparables: PPA = PER × UPA</div>
        <div class="ctlbar">
          <label class="fld">
            <span>Utilidad neta de la empresa ($)</span>
            <input type="number" min="0" step="10000" [value]="un()" (input)="un.set(val($event))" />
          </label>
          <label class="fld">
            <span>Cantidad de acciones</span>
            <input type="number" min="1" step="1000" [value]="acc()" (input)="acc.set(val($event))" />
          </label>
          <label class="fld">
            <span>PER de una empresa similar</span>
            <input type="number" min="0" step="0.5" [value]="per()" (input)="per.set(val($event))" />
          </label>
        </div>
        <div class="kpis">
          <div class="kpi info">
            <div class="k">Utilidad por acción (UPA)</div>
            <div class="v">{{ money(upa(), 2) }}</div>
            <div class="s">Utilidad neta / cantidad de acciones</div>
          </div>
          <div class="kpi good">
            <div class="k">Precio por acción (PPA)</div>
            <div class="v">{{ money(upa() * per(), 2) }}</div>
            <div class="s">PER comparable × UPA propia</div>
          </div>
        </div>
        <div class="status">
          Un PER de {{ num(per(), 1) }} significa que el mercado paga {{ num(per(), 1) }} veces la utilidad anual por acción. Ese precio no tiene por qué
          coincidir con el valor de la acción en los libros: depende de las <strong>expectativas</strong>.
        </div>
      }
    </div>
  `,
  styles: `
    .nom { fill: #3d4a6b; }
    .pv { fill: #d2a8ff; }
    .dur { fill: #ffd54f; }
    .durl { fill: #ffd54f; }
    .sub { font-weight: 700; color: #fff; margin: 20px 0 10px; padding-top: 16px; border-top: 1px solid var(--border); }
    .sub.first { margin-top: 0; padding-top: 0; border-top: none; }
  `,
})
export class BondDetail {
  readonly w = W;
  readonly h = H;
  readonly x0 = X0;
  readonly x1 = X1;
  readonly y0 = Y0;
  readonly money = money;
  readonly num = num;
  readonly pct = pct;
  readonly val = val;

  readonly tab = signal<'bono' | 'accion'>('bono');

  /* ---- bono ---- */
  readonly vn = signal(1000);
  readonly tc = signal(8);
  readonly gr = signal(10);
  readonly years = signal(4);

  readonly coupon = computed(() => (this.tc() / 100) * this.vn());

  /** flujo de cada año: cupón, y en el último también el valor nominal */
  private readonly flows = computed(() => {
    const n = this.years();
    const i = this.gr() / 100;
    return Array.from({ length: n }, (_, k) => {
      const t = k + 1;
      const f = this.coupon() + (t === n ? this.vn() : 0);
      return { t, f, pv: f / Math.pow(1 + i, t) };
    });
  });
  readonly price = computed(() => this.flows().reduce((s, x) => s + x.pv, 0));
  readonly duration = computed(() => this.flows().reduce((s, x) => s + x.t * x.pv, 0) / this.price());

  readonly rel = computed(() => {
    const d = this.price() - this.vn();
    return Math.abs(d) < 0.005 ? 'par' : d > 0 ? 'sobre' : 'bajo';
  });
  readonly relText = computed(() => ({ par: 'A la par: igual al valor nominal', sobre: 'Sobre la par: vale más que el nominal', bajo: 'Bajo la par: vale menos que el nominal' })[this.rel()]);

  private readonly slot = computed(() => (X1 - X0) / this.years());
  readonly bars = computed(() => {
    const fl = this.flows();
    const max = Math.max(...fl.map((x) => x.f), 1);
    const slot = this.slot();
    const w = Math.min(slot * 0.6, 54);
    const scale = (Y0 - Y1) / max;
    return fl.map((x, idx) => ({ t: x.t, x: X0 + slot * idx + (slot - w) / 2, w, hF: x.f * scale, yF: Y0 - x.f * scale, hP: x.pv * scale, yP: Y0 - x.pv * scale }));
  });
  /** posición horizontal de la duration, en la misma escala que las barras */
  readonly durX = computed(() => X0 + this.slot() * (this.duration() - 0.5));
  readonly durMark = computed(() => {
    const x = this.durX();
    return x - 7 + ',21 ' + (x + 7) + ',21 ' + x + ',' + 31;
  });

  readonly bondText = computed(() => {
    const rel = this.rel();
    const head =
      rel === 'par'
        ? 'El cupón paga lo mismo que rinde el mercado, así que el bono vale exactamente su <strong>valor nominal</strong>.'
        : rel === 'bajo'
          ? 'El bono paga <strong>menos cupón (' + num(this.tc(), 1) + '%)</strong> que lo que rinde hoy un activo similar (' + num(this.gr(), 1) + '%). Para compensar, cotiza <strong>bajo la par</strong>: nadie paga el nominal por un cupón peor.'
          : 'El bono paga <strong>más cupón (' + num(this.tc(), 1) + '%)</strong> que lo que rinde hoy un activo similar (' + num(this.gr(), 1) + '%). Por eso cotiza <strong>sobre la par</strong>.';
    return head + ' Si la going rate <strong>sube, el precio baja</strong>, y al revés. La duration (' + num(this.duration(), 2) + ' años) mide dónde está el baricentro de los cobros: cuanto más larga, más sensible es el precio a un cambio de tasas.';
  });

  /* ---- acción ---- */
  readonly d1 = signal(50);
  readonly rs = signal(14);
  readonly g = signal(4);
  readonly gordon = computed(() => (this.rs() > this.g() ? this.d1() / ((this.rs() - this.g()) / 100) : null));

  readonly un = signal(2000000);
  readonly acc = signal(100000);
  readonly per = signal(12);
  readonly upa = computed(() => this.un() / Math.max(1, this.acc()));
}
