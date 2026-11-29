import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { num } from './fmt';

/*
 * Ejercicio integrador EBT I SA (septiembre 2023), asiento por asiento.
 * Con cada paso se actualizan el Mayor (cuentas T), el Cuadro de Resultados
 * y el Balance, y se comprueba que Activo = Pasivo + PN.
 */

type Kind = 'A' | 'P' | 'PN' | 'I' | 'E';

interface Acc {
  id: string;
  name: string;
  kind: Kind;
}

const ACCS: Acc[] = [
  { id: 'disp', name: 'Disponibilidades', kind: 'A' },
  { id: 'cc', name: 'Cuenta corriente', kind: 'A' },
  { id: 'pf', name: 'Plazo fijo', kind: 'A' },
  { id: 'cred', name: 'Créditos por ventas', kind: 'A' },
  { id: 'bu', name: 'Bienes de uso', kind: 'A' },
  { id: 'ivacf', name: 'IVA C.F.', kind: 'A' },
  { id: 'banc', name: 'Deudas bancarias', kind: 'P' },
  { id: 'suelp', name: 'Sueldos a pagar', kind: 'P' },
  { id: 'prev', name: 'Deudas previsionales', kind: 'P' },
  { id: 'ivadf', name: 'IVA D.F.', kind: 'P' },
  { id: 'cap', name: 'Capital social', kind: 'PN' },
  { id: 'vtas', name: 'Ventas', kind: 'I' },
  { id: 'intg', name: 'Intereses ganados', kind: 'I' },
  { id: 'cmv', name: 'Costo de ventas', kind: 'E' },
  { id: 'suel', name: 'Sueldos adm. y ventas', kind: 'E' },
  { id: 'cs', name: 'Cargas sociales', kind: 'E' },
  { id: 'alq', name: 'Alquileres', kind: 'E' },
  { id: 'fest', name: 'Gastos de festejos', kind: 'E' },
  { id: 'intp', name: 'Intereses pagados', kind: 'E' },
  { id: 'ig', name: 'Impuesto a las ganancias', kind: 'E' },
];
const ACC = new Map(ACCS.map((a) => [a.id, a]));

interface Line {
  acc: string;
  d?: number;
  h?: number;
}

interface Entry {
  date: string;
  title: string;
  lines: Line[];
  note: string;
}

const ENTRIES: Entry[] = [
  {
    date: '01/09',
    title: 'Balance inicial',
    lines: [{ acc: 'disp', d: 200000 }, { acc: 'cc', d: 1000000 }, { acc: 'banc', h: 200000 }, { acc: 'cap', h: 1000000 }],
    note: 'Los socios aportaron $1.000.000 y el banco prestó $200.000. Activo = Pasivo + PN desde el minuto cero: $1.200.000 de cada lado.',
  },
  {
    date: '01/09',
    title: 'Alquiler de la oficina: $150.000 + IVA',
    lines: [{ acc: 'alq', d: 150000 }, { acc: 'ivacf', d: 31500 }, { acc: 'cc', h: 181500 }],
    note: 'El gasto se registra por el neto ($150.000). El IVA ($31.500) no es gasto: es crédito fiscal, un derecho contra el Estado (activo).',
  },
  {
    date: '01/09',
    title: 'Compra de computadoras: $500.000 + IVA',
    lines: [{ acc: 'bu', d: 500000 }, { acc: 'ivacf', d: 105000 }, { acc: 'cc', h: 605000 }],
    note: 'No es un gasto: es un bien de uso (activo no corriente). Se activa por $500.000, sin el IVA. Cambia la forma del activo y el resultado no se mueve.',
  },
  {
    date: '01/09',
    title: 'Plazo fijo de $200.000 al 10% mensual',
    lines: [{ acc: 'pf', d: 200000 }, { acc: 'cc', h: 200000 }],
    note: 'Activo contra activo: la plata pasa de la cuenta corriente al plazo fijo. Constituirlo no es un gasto ni toca el resultado.',
  },
  {
    date: '08/09',
    title: 'Venta de $1.000.000 + IVA cobrada por transferencia',
    lines: [{ acc: 'cc', d: 1210000 }, { acc: 'vtas', h: 1000000 }, { acc: 'ivadf', h: 210000 }],
    note: 'Entran $1.210.000, pero el ingreso es $1.000.000. Los $210.000 de IVA son una deuda con el Estado (pasivo): la empresa los recauda, no los gana.',
  },
  {
    date: '08/09',
    title: 'Costo de esa venta: $200.000 + IVA, pagado',
    lines: [{ acc: 'cmv', d: 200000 }, { acc: 'ivacf', d: 42000 }, { acc: 'cc', h: 242000 }],
    note: 'El costo es egreso por el neto, y su IVA suma crédito fiscal. El crédito fiscal se va acumulando para compensar el débito.',
  },
  {
    date: '15/09',
    title: 'Se devengan los sueldos: $500.000',
    lines: [{ acc: 'suel', d: 500000 }, { acc: 'suelp', h: 500000 }],
    note: 'Se devengan hoy aunque se paguen el último día hábil: egreso contra pasivo. No sale plata todavía. Los sueldos no llevan IVA.',
  },
  {
    date: '15/09',
    title: 'Cargas sociales: 30% de los sueldos',
    lines: [{ acc: 'cs', d: 150000 }, { acc: 'prev', h: 150000 }],
    note: 'Egreso contra una deuda previsional que se paga el 5 del mes siguiente. Por eso va a seguir en el Balance al cierre.',
  },
  {
    date: '22/09',
    title: 'Venta de $500.000 + IVA a cobrar en 15 días',
    lines: [{ acc: 'cred', d: 605000 }, { acc: 'vtas', h: 500000 }, { acc: 'ivadf', h: 105000 }],
    note: 'No entra plata, pero la venta ya ocurrió: se devenga. Nace un crédito de $605.000 y el resultado sube hoy. Económico sí, financiero todavía no. Y el IVA ya se debe.',
  },
  {
    date: '22/09',
    title: 'Costo de esa venta: $100.000 + IVA, pagado en el momento',
    lines: [{ acc: 'cmv', d: 100000 }, { acc: 'ivacf', d: 21000 }, { acc: 'cc', h: 121000 }],
    note: 'Este costo sí se paga ya, antes de cobrar la venta: la empresa está financiando a su cliente con plata propia.',
  },
  {
    date: '28/09',
    title: 'Fiesta: $50.000 en efectivo, sin IVA',
    lines: [{ acc: 'fest', d: 50000 }, { acc: 'disp', h: 50000 }],
    note: 'Sale de Disponibilidades (efectivo), no de la cuenta corriente. Es un gasto secundario: va después de la utilidad de explotación.',
  },
  {
    date: '29/09',
    title: 'Se pagan los sueldos',
    lines: [{ acc: 'suelp', d: 500000 }, { acc: 'cc', h: 500000 }],
    note: 'Se cancela el pasivo. Acá no hay egreso: ya se registró el 15, al devengar. La cuenta Sueldos a pagar queda en cero.',
  },
  {
    date: '29/09',
    title: 'Vence el plazo fijo y se reconstituye capitalizando el interés',
    lines: [{ acc: 'pf', d: 20000 }, { acc: 'intg', h: 20000 }],
    note: '10% de $200.000 = $20.000. El interés se capitaliza: sube el plazo fijo y es un ingreso, aunque no pasó por la cuenta corriente.',
  },
  {
    date: '29/09',
    title: 'Cuota del préstamo: $20.000 de capital + 1% de interés',
    lines: [{ acc: 'banc', d: 20000 }, { acc: 'intp', d: 2000 }, { acc: 'cc', h: 22000 }],
    note: 'De los $22.000 que salen, $20.000 cancelan deuda (pasivo) y solo $2.000 son resultado: el 1% de $200.000.',
  },
  {
    date: '29/09',
    title: 'Impuesto a las ganancias del mes: 35%',
    lines: [{ acc: 'ig', d: 128800 }, { acc: 'cc', h: 128800 }],
    note: '35% de la utilidad antes de impuestos ($368.000) = $128.800. Se devenga y se paga el mismo día. Así queda una utilidad neta de $239.200.',
  },
];

const KIND_NAME: Record<Kind, string> = { A: 'Activo', P: 'Pasivo', PN: 'PN', I: 'Ingreso', E: 'Egreso' };

@Component({
  selector: 'app-ledger-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">📚 EBT I SA paso a paso: del asiento al Balance</div>
          <div class="caption">Avanzá de a un asiento y mirá cómo se mueven el Mayor, el resultado y el patrimonio.</div>
        </div>
        <div class="nav">
          <button class="ctl" (click)="go(0)" [disabled]="step() === 0" aria-label="Volver al inicio">⏮</button>
          <button class="ctl" (click)="go(step() - 1)" [disabled]="step() === 0">← Anterior</button>
          <button class="ctl pri" (click)="go(step() + 1)" [disabled]="step() === last">Siguiente →</button>
          <button class="ctl" (click)="go(last)" [disabled]="step() === last" aria-label="Ir al final">⏭</button>
        </div>
      </div>

      <div class="strip">
        @for (e of entries; track $index; let i = $index) {
          <button class="dot" [class.done]="i < step()" [class.cur]="i === step()" (click)="go(i)" [attr.title]="e.date + ' · ' + e.title">{{ i }}</button>
        }
      </div>

      <div class="entry">
        <div class="ehead">
          <span class="edate">{{ current().date }}</span>
          <span class="etitle">{{ current().title }}</span>
          <span class="estep">Asiento {{ step() }} de {{ last }}</span>
        </div>
        <div class="tw">
          <table class="wt">
            <tr><th>Cuenta</th><th>Debe</th><th>Haber</th></tr>
            @for (l of currentLines(); track l.acc) {
              <tr>
                <td [class.ind]="!!l.h"><span class="badge" [attr.data-k]="l.kind">{{ l.kindName }}</span> {{ l.name }}</td>
                <td>{{ l.d ? fmt(l.d) : '' }}</td>
                <td>{{ l.h ? fmt(l.h) : '' }}</td>
              </tr>
            }
            <tr class="tot"><td>Σ Debe = Σ Haber</td><td>{{ fmt(sumD()) }}</td><td>{{ fmt(sumH()) }}</td></tr>
          </table>
        </div>
        <div class="note">💡 {{ current().note }}</div>
      </div>

      <div class="kpis">
        <div class="kpi info">
          <div class="k">Activo</div>
          <div class="v">{{ fmt(bal().activo) }}</div>
          <div class="s">= Pasivo + PN: {{ fmt(bal().pasivo + bal().pn) }} {{ bal().ok ? '✔' : '✗' }}</div>
        </div>
        <div class="kpi" [class.good]="res().neta > 0" [class.bad]="res().neta < 0">
          <div class="k">Resultado acumulado (económico)</div>
          <div class="v">{{ fmt(res().neta) }}</div>
          <div class="s">Ingresos − egresos devengados</div>
        </div>
        <div class="kpi warn">
          <div class="k">Caja y bancos (financiero)</div>
          <div class="v">{{ fmt(cash()) }}</div>
          <div class="s">Disponibilidades + cta. cte. Arrancó en 1.200.000</div>
        </div>
      </div>

      <div class="tabs">
        <div class="seg">
          <button [class.on]="view() === 'mayor'" (click)="view.set('mayor')">Libro Mayor</button>
          <button [class.on]="view() === 'estados'" (click)="view.set('estados')">Resultados y Balance</button>
        </div>
      </div>

      @if (view() === 'mayor') {
        <div class="mayor">
          @for (t of taccounts(); track t.id) {
            <div class="t" [class.hit]="t.hit">
              <div class="tname"><span class="badge" [attr.data-k]="t.kind">{{ t.kindName }}</span> {{ t.name }}</div>
              <div class="tbody">
                <div class="tcol">
                  @for (m of t.debe; track $index) { <div [class.new]="m.cur">{{ fmt(m.v) }}</div> }
                </div>
                <div class="tcol r">
                  @for (m of t.haber; track $index) { <div [class.new]="m.cur">{{ fmt(m.v) }}</div> }
                </div>
              </div>
              <div class="tsaldo">{{ t.saldoLabel }} <b>{{ fmt(t.saldo) }}</b></div>
            </div>
          }
        </div>
        <div class="legend"><span>Izquierda: debe · derecha: haber · resaltado: lo que mueve el asiento actual</span></div>
      } @else {
        <div class="estados">
          <div class="tw">
            <table class="wt">
              <tr><th>Cuadro de Resultados</th><th>$</th></tr>
              <tr><td>Ventas</td><td>{{ fmt(res().ventas) }}</td></tr>
              <tr><td>Costo de ventas</td><td class="neg">{{ par(res().cmv) }}</td></tr>
              <tr class="tot"><td>Utilidad bruta</td><td>{{ fmt(res().bruta) }}</td></tr>
              <tr><td>Sueldos adm. y ventas</td><td class="neg">{{ par(res().sueldos) }}</td></tr>
              <tr><td>Cargas sociales</td><td class="neg">{{ par(res().cargas) }}</td></tr>
              <tr><td>Alquiler</td><td class="neg">{{ par(res().alq) }}</td></tr>
              <tr class="tot"><td>Utilidad de explotación</td><td>{{ fmt(res().explot) }}</td></tr>
              <tr><td>Gastos secundarios</td><td class="neg">{{ par(res().fest) }}</td></tr>
              <tr class="tot"><td>Utilidad operativa</td><td>{{ fmt(res().oper) }}</td></tr>
              <tr><td>Intereses ganados</td><td>{{ fmt(res().intg) }}</td></tr>
              <tr><td>Intereses pagados</td><td class="neg">{{ par(res().intp) }}</td></tr>
              <tr class="tot"><td>Utilidad antes de I.G.</td><td>{{ fmt(res().antes) }}</td></tr>
              <tr><td>Impuesto a las ganancias</td><td class="neg">{{ par(res().ig) }}</td></tr>
              <tr class="tot"><td>UTILIDAD NETA</td><td>{{ fmt(res().neta) }}</td></tr>
            </table>
          </div>
          <div class="tw">
            <table class="wt">
              <tr><th>Balance</th><th>$</th></tr>
              @for (r of bal().rows; track r.label) {
                <tr [class.tot]="r.tot"><td>{{ r.label }}</td><td>{{ fmt(r.v) }}</td></tr>
              }
            </table>
            <div class="check" [class.ok]="bal().ok">
              Activo {{ fmt(bal().activo) }} {{ bal().ok ? '=' : '≠' }} Pasivo + PN {{ fmt(bal().pasivo + bal().pn) }}
            </div>
          </div>
        </div>
      }

      @if (step() === last) {
        <div class="status good">
          <strong>Cierre del mes.</strong> La empresa ganó <strong>$239.200</strong> y el PN pasó de $1.000.000 a $1.239.200. Pero la caja y los bancos
          bajaron de $1.200.000 a <strong>$359.700</strong>: hay $605.000 sin cobrar, $500.000 en equipos y $220.000 en el plazo fijo. Económico ≠ financiero.
        </div>
      }
    </div>
  `,
  styles: `
    .nav { display: flex; gap: 6px; flex-wrap: wrap; }
    .strip { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 12px; }
    .dot {
      width: 30px; height: 30px; border-radius: 8px; border: 1px solid var(--border); background: #10151f;
      color: var(--text-dim); font: inherit; font-size: 0.78rem; font-weight: 700; cursor: pointer;
    }
    .dot.done { background: rgba(46, 160, 67, 0.18); border-color: #2ea04388; color: #7ee787; }
    .dot.cur { background: #1f6feb; border-color: #1f6feb; color: #fff; }

    .entry { background: #171e2e; border: 1px solid var(--border); border-radius: 10px; padding: 14px; }
    .ehead { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 10px; margin-bottom: 10px; }
    .edate { font-family: Consolas, monospace; color: var(--yellow); font-weight: 700; }
    .etitle { font-weight: 700; color: #fff; flex: 1; min-width: 200px; }
    .estep { font-size: 0.72rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.04em; }
    .ind { padding-left: 28px !important; }
    .note { margin-top: 10px; font-size: 0.9rem; line-height: 1.55; color: var(--text); }

    .badge { display: inline-block; font-size: 0.62rem; font-weight: 800; border-radius: 5px; padding: 1px 6px; margin-right: 4px; font-family: Consolas, monospace; text-transform: uppercase; border: 1px solid; }
    .badge[data-k='A'] { color: #7ee787; border-color: #2ea04388; }
    .badge[data-k='P'] { color: #ef9a9a; border-color: #ef535088; }
    .badge[data-k='PN'] { color: #d2a8ff; border-color: #8957e588; }
    .badge[data-k='I'] { color: #79c0ff; border-color: #1f6feb88; }
    .badge[data-k='E'] { color: #ffa657; border-color: #f0883e88; }

    .tabs { margin: 4px 0 12px; }
    .mayor { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; }
    .t { background: #10151f; border: 1px solid var(--border); border-radius: 10px; padding: 9px 10px; font-size: 0.8rem; }
    .t.hit { border-color: #1f6feb; box-shadow: 0 0 0 1px #1f6feb55; }
    .tname { font-weight: 700; color: #fff; padding-bottom: 6px; border-bottom: 2px solid #4a5878; }
    .tbody { display: grid; grid-template-columns: 1fr 1fr; min-height: 34px; }
    .tcol { padding: 5px 6px 5px 0; font-family: Consolas, monospace; text-align: right; }
    .tcol.r { border-left: 2px solid #4a5878; padding: 5px 0 5px 6px; }
    .tcol div { padding: 1px 3px; border-radius: 4px; }
    .tcol .new { background: rgba(31, 111, 235, 0.3); color: #fff; font-weight: 700; }
    .tsaldo { border-top: 1px solid var(--border); padding-top: 5px; color: var(--text-dim); display: flex; justify-content: space-between; gap: 6px; }
    .tsaldo b { color: var(--yellow); font-family: Consolas, monospace; }

    .estados { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-items: start; }
    .check { margin-top: 8px; font-size: 0.82rem; font-family: Consolas, monospace; text-align: center; padding: 7px; border-radius: 8px; border: 1px solid #ef535066; color: #ef9a9a; }
    .check.ok { border-color: #2ea04366; color: #7ee787; background: rgba(46, 160, 67, 0.08); }
    @media (max-width: 760px) { .estados { grid-template-columns: 1fr; } }
  `,
})
export class LedgerDetail {
  readonly entries = ENTRIES;
  readonly last = ENTRIES.length - 1;

  /** índice del último asiento registrado */
  readonly step = signal(0);
  readonly view = signal<'mayor' | 'estados'>('mayor');

  go(i: number): void {
    this.step.set(Math.min(this.last, Math.max(0, i)));
  }

  fmt(n: number): string {
    return num(n, 0);
  }
  /** los egresos se muestran entre paréntesis */
  par(n: number): string {
    return n ? '(' + num(n, 0) + ')' : '0';
  }

  readonly current = computed(() => ENTRIES[this.step()]);
  readonly currentLines = computed(() =>
    this.current().lines.map((l) => {
      const a = ACC.get(l.acc)!;
      return { ...l, name: a.name, kind: a.kind, kindName: KIND_NAME[a.kind] };
    }),
  );
  readonly sumD = computed(() => this.current().lines.reduce((s, l) => s + (l.d ?? 0), 0));
  readonly sumH = computed(() => this.current().lines.reduce((s, l) => s + (l.h ?? 0), 0));

  /** total debitado y acreditado de cada cuenta hasta el paso actual */
  private readonly totals = computed(() => {
    const m = new Map<string, { d: number; h: number }>();
    for (const a of ACCS) m.set(a.id, { d: 0, h: 0 });
    for (let i = 0; i <= this.step(); i++) {
      for (const l of ENTRIES[i].lines) {
        const t = m.get(l.acc)!;
        t.d += l.d ?? 0;
        t.h += l.h ?? 0;
      }
    }
    return m;
  });

  /** saldo según la naturaleza de la cuenta: deudor para activo y egresos, acreedor para el resto */
  private bal1(id: string): number {
    const t = this.totals().get(id)!;
    const k = ACC.get(id)!.kind;
    return k === 'A' || k === 'E' ? t.d - t.h : t.h - t.d;
  }

  readonly taccounts = computed(() => {
    const k = this.step();
    const out = [];
    for (const a of ACCS) {
      const debe: { v: number; cur: boolean }[] = [];
      const haber: { v: number; cur: boolean }[] = [];
      for (let i = 0; i <= k; i++) {
        for (const l of ENTRIES[i].lines) {
          if (l.acc !== a.id) continue;
          if (l.d) debe.push({ v: l.d, cur: i === k });
          if (l.h) haber.push({ v: l.h, cur: i === k });
        }
      }
      if (!debe.length && !haber.length) continue;
      const t = this.totals().get(a.id)!;
      const diff = t.d - t.h;
      out.push({
        id: a.id,
        name: a.name,
        kind: a.kind,
        kindName: KIND_NAME[a.kind],
        debe,
        haber,
        hit: debe.some((m) => m.cur) || haber.some((m) => m.cur),
        saldo: Math.abs(diff),
        saldoLabel: diff === 0 ? 'Saldada' : diff > 0 ? 'Saldo deudor' : 'Saldo acreedor',
      });
    }
    return out;
  });

  readonly res = computed(() => {
    this.totals();
    const ventas = this.bal1('vtas');
    const cmv = this.bal1('cmv');
    const bruta = ventas - cmv;
    const sueldos = this.bal1('suel');
    const cargas = this.bal1('cs');
    const alq = this.bal1('alq');
    const explot = bruta - sueldos - cargas - alq;
    const fest = this.bal1('fest');
    const oper = explot - fest;
    const intg = this.bal1('intg');
    const intp = this.bal1('intp');
    const antes = oper + intg - intp;
    const ig = this.bal1('ig');
    return { ventas, cmv, bruta, sueldos, cargas, alq, explot, fest, oper, intg, intp, antes, ig, neta: antes - ig };
  });

  readonly cash = computed(() => {
    this.totals();
    return this.bal1('disp') + this.bal1('cc');
  });

  readonly bal = computed(() => {
    this.totals();
    const iva = this.bal1('ivadf') - this.bal1('ivacf'); // > 0: a pagar
    const rows: { label: string; v: number; tot?: boolean }[] = [];
    const add = (label: string, v: number) => {
      if (Math.abs(v) > 0.001) rows.push({ label, v });
      return v;
    };

    let ac = 0;
    ac += add('Disponibilidades', this.bal1('disp'));
    ac += add('Cuenta corriente', this.bal1('cc'));
    ac += add('Plazo fijo', this.bal1('pf'));
    ac += add('Créditos por ventas', this.bal1('cred'));
    if (iva < 0) ac += add('IVA saldo a favor', -iva);
    rows.push({ label: 'Total activo corriente', v: ac, tot: true });
    const anc = add('Bienes de uso', this.bal1('bu'));
    const activo = ac + anc;
    rows.push({ label: 'TOTAL ACTIVO', v: activo, tot: true });

    let pasivo = 0;
    pasivo += add('Deudas bancarias', this.bal1('banc'));
    pasivo += add('Sueldos a pagar', this.bal1('suelp'));
    pasivo += add('Deudas previsionales', this.bal1('prev'));
    if (iva > 0) pasivo += add('IVA a pagar', iva);
    rows.push({ label: 'Total pasivo', v: pasivo, tot: true });

    const cap = add('Capital', this.bal1('cap'));
    const neta = this.res().neta;
    rows.push({ label: 'Utilidades del ejercicio', v: neta });
    const pn = cap + neta;
    rows.push({ label: 'Total PN', v: pn, tot: true });
    rows.push({ label: 'TOTAL PASIVO + PN', v: pasivo + pn, tot: true });

    return { rows, activo, pasivo, pn, ok: Math.abs(activo - pasivo - pn) < 0.01 };
  });
}
