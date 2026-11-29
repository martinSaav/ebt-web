import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { clamp, money, pct, val } from './fmt';

/*
 * Los cuatro sistemas de devolución de préstamos de la clase, con el
 * cuadro de marcha completo y una comparación de qué pasa si hay que
 * refinanciar a mitad de camino.
 */

type Sys = 'frances' | 'aleman' | 'bullet' | 'directo';

interface Row {
  k: number;
  cuota: number;
  interes: number;
  amort: number;
  saldo: number;
}

const SYS: { id: Sys; name: string; desc: string }[] = [
  { id: 'frances', name: 'Francés', desc: 'Cuota constante. Al principio casi todo es interés; la amortización crece cuota a cuota.' },
  { id: 'aleman', name: 'Alemán', desc: 'Amortización constante. La cuota arranca más alta y va bajando, porque el interés se calcula sobre un saldo cada vez menor.' },
  { id: 'bullet', name: 'Bullet', desc: 'Solo se pagan intereses, y todo el capital junto en la última cuota.' },
  { id: 'directo', name: 'Directo', desc: 'Amortización e interés constantes, pero el interés se calcula siempre sobre la deuda original, no sobre el saldo.' },
];

function schedule(sys: Sys, p: number, i: number, n: number): Row[] {
  const rows: Row[] = [];
  let saldo = p;
  const cuotaFr = i > 0 ? (p * i) / (1 - Math.pow(1 + i, -n)) : p / n;
  for (let k = 1; k <= n; k++) {
    let interes = 0;
    let amort = 0;
    switch (sys) {
      case 'frances':
        interes = saldo * i;
        amort = cuotaFr - interes;
        break;
      case 'aleman':
        interes = saldo * i;
        amort = p / n;
        break;
      case 'bullet':
        interes = p * i;
        amort = k === n ? p : 0;
        break;
      case 'directo':
        interes = p * i;
        amort = p / n;
        break;
    }
    saldo -= amort;
    rows.push({ k, cuota: interes + amort, interes, amort, saldo: Math.abs(saldo) < 1e-6 ? 0 : saldo });
  }
  return rows;
}

/** tasa por período que iguala el valor presente de las cuotas con el préstamo */
function irr(p: number, cuotas: number[]): number {
  let lo = 0;
  let hi = 5;
  for (let it = 0; it < 80; it++) {
    const mid = (lo + hi) / 2;
    const pv = cuotas.reduce((s, c, k) => s + c / Math.pow(1 + mid, k + 1), 0);
    if (pv > p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

const W = 640;
const H = 250;
const X0 = 16;
const X1 = 624;
const Y0 = 214;
const Y1 = 16;

@Component({
  selector: 'app-loan-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">🏦 Sistemas de préstamos: el mismo préstamo, cuatro formas de devolverlo</div>
          <div class="caption">{{ info().desc }}</div>
        </div>
        <div class="seg">
          @for (s of systems; track s.id) {
            <button [class.on]="sys() === s.id" (click)="sys.set(s.id)">{{ s.name }}</button>
          }
        </div>
      </div>

      <div class="ctlbar">
        <label class="fld">
          <span>Préstamo ($)</span>
          <input type="number" min="1" step="1000" [value]="p()" (input)="p.set(val($event))" />
        </label>
        <label class="sld">
          <span>Tasa por período: <b>{{ rate() }}%</b></span>
          <input type="range" min="0.5" max="20" step="0.5" [value]="rate()" (input)="rate.set(val($event))" />
        </label>
        <label class="sld">
          <span>Cantidad de cuotas: <b>{{ n() }}</b></span>
          <input type="range" min="2" max="24" step="1" [value]="n()" (input)="setN(val($event))" />
        </label>
      </div>

      <svg class="chart" [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid meet">
        <line [attr.x1]="x0" [attr.y1]="y0" [attr.x2]="x1" [attr.y2]="y0" class="ax" />
        @for (b of bars(); track b.k) {
          <rect [attr.x]="b.x" [attr.y]="b.yA" [attr.width]="b.w" [attr.height]="b.hA" class="ba" />
          <rect [attr.x]="b.x" [attr.y]="b.yI" [attr.width]="b.w" [attr.height]="b.hI" class="bi" />
          <text [attr.x]="b.x + b.w / 2" [attr.y]="y0 + 15" text-anchor="middle" class="tick">{{ b.k }}</text>
        }
        <text [attr.x]="(x0 + x1) / 2" [attr.y]="h - 5" text-anchor="middle" class="axl">Cuota</text>
      </svg>
      <div class="legend">
        <span><i style="background:#34d399;height:10px"></i> amortización (devuelve capital)</span>
        <span><i style="background:#ef5350;height:10px"></i> interés (costo del dinero)</span>
      </div>

      <div class="kpis">
        <div class="kpi info">
          <div class="k">{{ constCuota() ? 'Cuota' : 'Primera y última cuota' }}</div>
          <div class="v">{{ constCuota() ? money(rows()[0].cuota, 2) : money(rows()[0].cuota, 2) + ' → ' + money(rows()[n() - 1].cuota, 2) }}</div>
          <div class="s">{{ constCuota() ? 'Igual todos los períodos' : 'Cambia de un período a otro' }}</div>
        </div>
        <div class="kpi bad">
          <div class="k">Total de intereses</div>
          <div class="v">{{ money(totalInt(), 2) }}</div>
          <div class="s">{{ pct(totalInt() / p()) }} del préstamo</div>
        </div>
        @if (sys() === 'directo') {
          <div class="kpi warn">
            <div class="k">Tasa real sobre saldos</div>
            <div class="v">{{ pct(trueRate(), 2) }}</div>
            <div class="s">Publican {{ rate() }}%, pero se paga esto</div>
          </div>
        } @else {
          <div class="kpi">
            <div class="k">Total pagado</div>
            <div class="v">{{ money(p() + totalInt(), 2) }}</div>
            <div class="s">Capital + intereses</div>
          </div>
        }
      </div>

      <div class="tw">
        <table class="wt">
          <tr><th>N°</th><th>Cuota</th><th>Interés</th><th>Amortización</th><th>Saldo</th></tr>
          @for (r of rows(); track r.k) {
            <tr [class.cut]="r.k === cut()">
              <td>{{ r.k }}</td>
              <td>{{ money(r.cuota, 2) }}</td>
              <td class="neg">{{ money(r.interes, 2) }}</td>
              <td class="pos">{{ money(r.amort, 2) }}</td>
              <td>{{ money(r.saldo, 2) }}</td>
            </tr>
          }
          <tr class="tot"><td>Total</td><td>{{ money(p() + totalInt(), 2) }}</td><td>{{ money(totalInt(), 2) }}</td><td>{{ money(p(), 2) }}</td><td></td></tr>
        </table>
      </div>

      <div class="sub">🔁 ¿Y si dejo de pagar y tengo que refinanciar?</div>
      <div class="ctlbar">
        <label class="sld">
          <span>Dejo de pagar después de la cuota: <b>{{ cut() }}</b> de {{ n() }}</span>
          <input type="range" min="1" [max]="n() - 1" step="1" [value]="cut()" (input)="cut.set(val($event))" />
        </label>
      </div>
      <div class="tw">
        <table class="wt">
          <tr><th>Sistema</th><th>Ya pagué</th><th>Capital devuelto</th><th>Capital que sigo debiendo</th><th>Intereses totales</th></tr>
          @for (c of compare(); track c.id) {
            <tr [class.tot]="c.id === sys()">
              <td>{{ c.name }}</td>
              <td>{{ money(c.paid, 2) }}</td>
              <td class="pos">{{ money(c.amort, 2) }}</td>
              <td class="neg">{{ money(c.owed, 2) }}</td>
              <td>{{ money(c.totalInt, 2) }}</td>
            </tr>
          }
        </table>
      </div>
      <div class="status">
        <span [innerHTML]="text()"></span>
      </div>
    </div>
  `,
  styles: `
    .ba { fill: #34d399; }
    .bi { fill: #ef5350; }
    .tw { margin: 12px 0; max-height: 420px; overflow-y: auto; }
    .cut td { border-bottom: 2px dashed #ffd54f !important; }
    .sub { font-weight: 700; color: #fff; margin: 20px 0 10px; padding-top: 16px; border-top: 1px solid var(--border); }
  `,
})
export class LoanDetail {
  readonly w = W;
  readonly h = H;
  readonly x0 = X0;
  readonly x1 = X1;
  readonly y0 = Y0;
  readonly money = money;
  readonly pct = pct;
  readonly val = val;
  readonly systems = SYS;

  readonly sys = signal<Sys>('frances');
  readonly p = signal(1000);
  readonly rate = signal(10);
  readonly n = signal(4);
  /** última cuota pagada antes del default */
  readonly cut = signal(2);

  setN(v: number): void {
    this.n.set(v);
    this.cut.set(clamp(Math.round(v / 2), 1, v - 1));
  }

  private readonly pp = computed(() => Math.max(1, this.p()));
  private readonly i = computed(() => this.rate() / 100);

  readonly info = computed(() => SYS.find((s) => s.id === this.sys())!);
  readonly rows = computed(() => schedule(this.sys(), this.pp(), this.i(), this.n()));
  readonly totalInt = computed(() => this.rows().reduce((s, r) => s + r.interes, 0));
  readonly constCuota = computed(() => this.sys() === 'frances' || this.sys() === 'directo');
  readonly trueRate = computed(() => irr(this.pp(), this.rows().map((r) => r.cuota)));

  readonly bars = computed(() => {
    const rows = this.rows();
    const max = Math.max(...rows.map((r) => r.cuota));
    const slot = (X1 - X0) / rows.length;
    const w = Math.min(slot * 0.7, 60);
    const scale = (Y0 - Y1) / max;
    return rows.map((r, idx) => {
      const hA = r.amort * scale;
      const hI = r.interes * scale;
      return { k: r.k, x: X0 + slot * idx + (slot - w) / 2, w, hA, hI, yA: Y0 - hA, yI: Y0 - hA - hI };
    });
  });

  readonly compare = computed(() => {
    const k = clamp(this.cut(), 1, this.n() - 1);
    return SYS.map((s) => {
      const rows = schedule(s.id, this.pp(), this.i(), this.n());
      const done = rows.slice(0, k);
      const amort = done.reduce((a, r) => a + r.amort, 0);
      return {
        id: s.id,
        name: s.name,
        paid: done.reduce((a, r) => a + r.cuota, 0),
        amort,
        owed: this.pp() - amort,
        totalInt: rows.reduce((a, r) => a + r.interes, 0),
      };
    });
  });

  readonly text = computed(() => {
    const c = this.compare();
    const by = (id: Sys) => c.find((x) => x.id === id)!;
    return 'Después de ' + this.cut() + ' cuotas, con el <strong>alemán</strong> ya devolviste ' + money(by('aleman').amort, 2) + ' de capital y con el <strong>francés</strong> ' + money(by('frances').amort, 2) + ': en el francés las primeras cuotas son casi todo interés. Con el <strong>bullet</strong> seguís debiendo todo (' + money(by('bullet').owed, 2) + '). El <strong>directo</strong> amortiza igual que el alemán, pero cobra intereses como si no hubieras devuelto nada. Cuanto menos capital amortizaste, más cara es la refinanciación.';
  });
}
