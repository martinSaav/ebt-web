import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { money, num, pct, val } from './fmt';

/*
 * Calculadora de ratios: liquidez, endeudamiento y rentabilidad.
 * Arranca con el cierre de EBT I SA y trae un caso "apalancado" para ver
 * por qué un ROE alto con PN chico no es mérito.
 */

interface Data {
  disp: number; // disponibilidades + inversiones
  cred: number; // créditos por ventas
  otrosAc: number; // resto del activo corriente
  anc: number; // activo no corriente
  pc: number; // pasivo corriente
  pnc: number; // pasivo no corriente
  ventas: number;
  bruta: number;
  neta: number;
}

const EBT: Data = { disp: 579700, cred: 605000, otrosAc: 0, anc: 500000, pc: 445500, pnc: 0, ventas: 1500000, bruta: 1200000, neta: 239200 };
const APAL: Data = { ...EBT, pnc: 1100000 };
const SUPER: Data = { disp: 300000, cred: 0, otrosAc: 500000, anc: 1200000, pc: 1000000, pnc: 200000, ventas: 6000000, bruta: 1500000, neta: 180000 };

type Tone = 'good' | 'warn' | 'bad' | 'info';

interface Ratio {
  k: string;
  v: string;
  s: string;
  tone: Tone;
}

@Component({
  selector: 'app-ratios-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">🔎 Calculadora de ratios</div>
          <div class="caption">Cargá un balance resumido y un resultado. Los números de arranque son los de EBT I SA al 30/09.</div>
        </div>
        <div class="presets">
          <button class="ctl" (click)="d.set(ebt)">EBT I SA</button>
          <button class="ctl" (click)="d.set(apal)">Muy endeudada</button>
          <button class="ctl" (click)="d.set(superm)">Supermercado</button>
        </div>
      </div>

      <div class="ctlbar">
        @for (f of fields; track f.key) {
          <label class="fld">
            <span>{{ f.label }}</span>
            <input type="number" step="10000" [value]="d()[f.key]" (input)="set(f.key, val($event))" />
          </label>
        }
      </div>

      <div class="chips">
        <div class="chip">Activo: <b>{{ money(activo()) }}</b></div>
        <div class="chip">Pasivo: <b>{{ money(pasivo()) }}</b></div>
        <div class="chip" [class.bad]="pn() <= 0">PN (Activo − Pasivo): <b>{{ money(pn()) }}</b></div>
      </div>

      @for (g of groups(); track g.title) {
        <div class="gtitle">{{ g.title }}</div>
        <div class="kpis">
          @for (r of g.items; track r.k) {
            <div class="kpi" [class.good]="r.tone === 'good'" [class.warn]="r.tone === 'warn'" [class.bad]="r.tone === 'bad'" [class.info]="r.tone === 'info'">
              <div class="k">{{ r.k }}</div>
              <div class="v">{{ r.v }}</div>
              <div class="s">{{ r.s }}</div>
            </div>
          }
        </div>
      }

      <div class="status">
        <span [innerHTML]="reading()"></span>
      </div>
    </div>
  `,
  styles: `
    .presets { display: flex; gap: 6px; flex-wrap: wrap; }
    .gtitle { font-size: 0.78rem; font-weight: 700; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.05em; margin: 16px 0 -4px; }
    .kpis { grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); }
  `,
})
export class RatiosDetail {
  readonly money = money;
  readonly val = val;
  readonly ebt = EBT;
  readonly apal = APAL;
  readonly superm = SUPER;

  readonly fields: { key: keyof Data; label: string }[] = [
    { key: 'disp', label: 'Disponibilidades + inversiones' },
    { key: 'cred', label: 'Créditos por ventas' },
    { key: 'otrosAc', label: 'Otros activos corrientes' },
    { key: 'anc', label: 'Activo no corriente' },
    { key: 'pc', label: 'Pasivo corriente' },
    { key: 'pnc', label: 'Pasivo no corriente' },
    { key: 'ventas', label: 'Ventas del mes' },
    { key: 'bruta', label: 'Utilidad bruta' },
    { key: 'neta', label: 'Utilidad neta' },
  ];

  readonly d = signal<Data>(EBT);

  set(key: keyof Data, v: number): void {
    this.d.update((x) => ({ ...x, [key]: v }));
  }

  readonly ac = computed(() => this.d().disp + this.d().cred + this.d().otrosAc);
  readonly activo = computed(() => this.ac() + this.d().anc);
  readonly pasivo = computed(() => this.d().pc + this.d().pnc);
  readonly pn = computed(() => this.activo() - this.pasivo());

  readonly groups = computed<{ title: string; items: Ratio[] }[]>(() => {
    const x = this.d();
    const ac = this.ac();
    const activo = this.activo();
    const pasivo = this.pasivo();
    const pn = this.pn();
    const liq = ac / x.pc;
    const acida = x.disp / x.pc;
    const kt = ac - x.pc;

    return [
      {
        title: 'Liquidez · ¿puedo pagar lo que vence?',
        items: [
          { k: 'Liquidez corriente', v: num(liq, 2), s: 'AC / PC · referencia: mayor a 1', tone: liq >= 1 ? 'good' : 'bad' },
          { k: 'Liquidez inmediata', v: num(acida, 2), s: '(Disp. + inversiones) / PC · referencia: cerca de 1', tone: acida >= 0.9 ? 'good' : acida >= 0.5 ? 'warn' : 'bad' },
          { k: 'Capital de trabajo', v: money(kt), s: 'AC − PC · referencia: positivo', tone: kt > 0 ? 'good' : 'bad' },
          { k: 'Días de cobranza', v: num((x.cred / x.ventas) * 30, 1), s: 'Créditos / Ventas × 30', tone: 'info' },
        ],
      },
      {
        title: 'Endeudamiento · ¿de quién es la empresa?',
        items: [
          { k: 'Endeudamiento', v: pct(pasivo / activo), s: 'Pasivo / Activo: lo que financiaron terceros', tone: 'info' },
          { k: 'Deuda / capital propio', v: num(pasivo / pn, 2), s: 'Pasivo / PN: pesos de terceros por peso de los socios', tone: pn <= 0 ? 'bad' : 'info' },
          { k: 'Solvencia', v: num(activo / pasivo, 2), s: 'Activo / Pasivo: veces que el activo cubre la deuda', tone: activo >= pasivo ? 'info' : 'bad' },
        ],
      },
      {
        title: 'Rentabilidad · ¿vale la pena?',
        items: [
          { k: 'Margen bruto', v: pct(x.bruta / x.ventas), s: 'Utilidad bruta / Ventas', tone: 'info' },
          { k: 'Margen neto', v: pct(x.neta / x.ventas), s: 'Utilidad neta / Ventas', tone: x.neta >= 0 ? 'info' : 'bad' },
          { k: 'ROA (del mes)', v: pct(x.neta / activo), s: 'Utilidad neta / Activo total', tone: 'info' },
          { k: 'ROE (del mes)', v: pct(x.neta / pn), s: 'Utilidad neta / PN', tone: pn <= 0 ? 'bad' : 'info' },
        ],
      },
    ];
  });

  readonly reading = computed(() => {
    const x = this.d();
    const liq = this.ac() / x.pc;
    const pn = this.pn();
    const parts: string[] = [];
    if (pn <= 0) {
      parts.push('<strong>PN negativo o nulo:</strong> los terceros financian más que todo el activo. Los ratios sobre PN dejan de tener sentido.');
    } else {
      const lev = this.pasivo() / pn;
      if (lev > 3) {
        parts.push('<strong>Ojo con el ROE.</strong> Hay $' + num(lev, 1) + ' de terceros por cada peso de los socios: un ROE de ' + pct(x.neta / pn) + ' con un PN tan chico es <strong>apalancamiento disfrazado</strong>, no mérito. El ROA (' + pct(x.neta / this.activo()) + ') cuenta la historia real del negocio.');
      } else {
        parts.push('La empresa es mayormente de los socios: los terceros financian el ' + pct(this.pasivo() / this.activo()) + ' del activo.');
      }
    }
    if (liq >= 1) {
      parts.push('Cubre lo que vence <strong>' + num(liq, 2) + ' veces</strong> con su activo corriente.');
    } else {
      parts.push('La liquidez corriente es <strong>menor a 1</strong>: en la mayoría de los rubros es una alarma, aunque un supermercado opera bien así porque cobra al contado y paga a 60 días. Por eso un ratio siempre se compara contra el sector.');
    }
    if (x.cred > x.disp) {
      parts.push('Hay más plata por cobrar que disponible: el punto de atención es la <strong>caja</strong>, no la solvencia.');
    }
    parts.push('Y son ratios de <strong>un mes</strong>: no se anualizan multiplicando por 12.');
    return parts.join(' ');
  });
}
