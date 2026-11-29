import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { money, val } from './fmt';

/*
 * Posición de IVA del mes: débito fiscal (ventas) contra crédito fiscal
 * (compras). Arranca con los números de EBT I SA y permite ver por qué un
 * exportador de servicios acumula saldo a favor.
 */

const ALIC = 0.21;

@Component({
  selector: 'app-iva-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">🧾 Posición de IVA: ¿cuánto hay que depositar?</div>
          <div class="caption">Débito fiscal de las ventas menos crédito fiscal de las compras. Alícuota del 21%.</div>
        </div>
        <div class="presets">
          <button class="ctl" (click)="load(1500000, 950000, 0)">EBT I SA</button>
          <button class="ctl" (click)="load(1500000, 950000, 100)">Exporta todo</button>
        </div>
      </div>

      <div class="ctlbar">
        <label class="fld">
          <span>Ventas netas del mes ($)</span>
          <input type="number" min="0" step="50000" [value]="sales()" (input)="sales.set(val($event))" />
        </label>
        <label class="fld">
          <span>Compras y gastos netos con IVA ($)</span>
          <input type="number" min="0" step="50000" [value]="buys()" (input)="buys.set(val($event))" />
        </label>
        <label class="sld">
          <span>Ventas que son exportación: <b>{{ exp() }}%</b></span>
          <input type="range" min="0" max="100" step="5" [value]="exp()" (input)="exp.set(val($event))" />
        </label>
      </div>

      <div class="bars">
        <div class="bar">
          <span class="bk">Débito fiscal <em>(pasivo)</em></span>
          <div class="track"><div class="fill df" [style.width.%]="wDf()"></div></div>
          <span class="bv">{{ money(df()) }}</span>
        </div>
        <div class="bar">
          <span class="bk">Crédito fiscal <em>(activo)</em></span>
          <div class="track"><div class="fill cf" [style.width.%]="wCf()"></div></div>
          <span class="bv">{{ money(cf()) }}</span>
        </div>
      </div>

      <div class="kpis">
        <div class="kpi">
          <div class="k">Ventas locales gravadas</div>
          <div class="v">{{ money(local()) }}</div>
          <div class="s">La exportación no genera débito</div>
        </div>
        <div class="kpi" [class.bad]="pos() > 0" [class.good]="pos() < 0">
          <div class="k">{{ pos() >= 0 ? 'IVA a pagar' : 'Saldo a favor' }}</div>
          <div class="v">{{ money(abs(pos())) }}</div>
          <div class="s">{{ pos() >= 0 ? 'Pasivo: se deposita en ARCA' : 'Activo: se usa en los meses siguientes' }}</div>
        </div>
        <div class="kpi info">
          <div class="k">Impacto en el resultado</div>
          <div class="v">$0</div>
          <div class="s">El IVA nunca es ingreso ni egreso</div>
        </div>
      </div>

      <div class="status" [class.good]="pos() < 0">
        <span [innerHTML]="text()"></span>
      </div>
    </div>
  `,
  styles: `
    .presets { display: flex; gap: 6px; flex-wrap: wrap; }
    .bars { display: flex; flex-direction: column; gap: 10px; background: #171e2e; border: 1px solid var(--border); border-radius: 10px; padding: 14px; }
    .bar { display: grid; grid-template-columns: 170px 1fr 110px; align-items: center; gap: 10px; }
    .bk { font-size: 0.84rem; font-weight: 600; color: #fff; }
    .bk em { color: var(--text-dim); font-weight: 400; }
    .track { height: 18px; background: #10151f; border-radius: 9px; overflow: hidden; border: 1px solid var(--border); }
    .fill { height: 100%; border-radius: 9px; transition: width 0.15s; }
    .fill.df { background: #ef5350; }
    .fill.cf { background: #34d399; }
    .bv { font-family: Consolas, monospace; font-size: 0.88rem; text-align: right; }
    @media (max-width: 640px) {
      .bar { grid-template-columns: 1fr auto; }
      .track { grid-column: 1 / -1; order: 3; }
    }
  `,
})
export class IvaDetail {
  readonly money = money;
  readonly val = val;
  readonly abs = Math.abs;

  readonly sales = signal(1500000);
  readonly buys = signal(950000);
  readonly exp = signal(0);

  readonly local = computed(() => Math.max(0, this.sales()) * (1 - this.exp() / 100));
  readonly df = computed(() => this.local() * ALIC);
  readonly cf = computed(() => Math.max(0, this.buys()) * ALIC);
  readonly pos = computed(() => this.df() - this.cf());

  private readonly max = computed(() => Math.max(this.df(), this.cf(), 1));
  readonly wDf = computed(() => (this.df() / this.max()) * 100);
  readonly wCf = computed(() => (this.cf() / this.max()) * 100);

  load(sales: number, buys: number, exp: number): void {
    this.sales.set(sales);
    this.buys.set(buys);
    this.exp.set(exp);
  }

  readonly text = computed(() => {
    const p = this.pos();
    if (p > 0) {
      return 'El débito supera al crédito: la empresa deposita <strong>' + money(p) + '</strong>. No es un costo: es IVA que cobró a sus clientes y que no le pertenece. El problema es <strong>financiero</strong>: se paga por lo devengado, aunque la venta todavía no se haya cobrado.';
    }
    if (p < 0) {
      return 'El crédito supera al débito: queda un <strong>saldo a favor de ' + money(-p) + '</strong>. Es un activo, pero es plata <strong>inmovilizada</strong> en ARCA. Le pasa a toda EBT que exporta servicios: compra con IVA y vende sin débito.';
    }
    return 'Débito y crédito se compensan exactamente: no hay nada para depositar ni saldo a favor.';
  });
}
