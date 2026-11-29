import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { num, val } from './fmt';

/*
 * Chequeo de requisitos de la Ley 27.506 (Economía del Conocimiento):
 * sujeto, actividad, 70% de facturación y "2 de 3" requisitos adicionales,
 * con los porcentajes por tamaño de empresa de la clase de Regímenes de promoción.
 */

type Persona = 'juridica' | 'mono' | 'sin';
type Size = 'micro' | 'pyme' | 'grande';
type Act = 'software' | 'bio' | 'prof' | 'i40' | 'auto';

/** umbrales mínimos por tamaño: [capacitación % masa salarial, I+D % facturación, exportaciones % facturación] */
const MIN: Record<Size, { cap: number; id: number; exp: number }> = {
  micro: { cap: 1, id: 1, exp: 4 },
  pyme: { cap: 2, id: 2, exp: 10 },
  grande: { cap: 5, id: 3, exp: 13 },
};

/** reducción de Ganancias según tamaño */
const GANANCIAS: Record<Size, number> = { micro: 60, pyme: 40, grande: 20 };

const ACTS: { k: Act; t: string }[] = [
  { k: 'software', t: 'Software y servicios informáticos (a)' },
  { k: 'bio', t: 'Biotecnología (c)' },
  { k: 'prof', t: 'Servicios profesionales de exportación (e)' },
  { k: 'i40', t: 'Automatización e industria 4.0 (i)' },
  { k: 'auto', t: 'Software solo para empresas de su grupo (autodesarrollo)' },
];

interface Preset {
  name: string;
  persona: Persona;
  size: Size;
  act: Act;
  alDia: boolean;
  noFactura: boolean;
  fact: number;
  calidad: boolean;
  cap: number;
  id: number;
  exp: number;
}

const PRESETS: Preset[] = [
  { name: 'Software factory PyME', persona: 'juridica', size: 'pyme', act: 'software', alDia: true, noFactura: false, fact: 85, calidad: true, cap: 1, id: 0, exp: 25 },
  { name: 'Biotech sin facturar', persona: 'juridica', size: 'micro', act: 'bio', alDia: true, noFactura: true, fact: 0, calidad: true, cap: 0, id: 4, exp: 0 },
  { name: 'Estudio contable chico', persona: 'juridica', size: 'micro', act: 'prof', alDia: true, noFactura: false, fact: 90, calidad: true, cap: 2, id: 0, exp: 8 },
  { name: 'Dev monotributista', persona: 'mono', size: 'micro', act: 'software', alDia: true, noFactura: false, fact: 100, calidad: true, cap: 0, id: 0, exp: 100 },
];

interface Check {
  label: string;
  ok: boolean;
  detail: string;
}

@Component({
  selector: 'app-edc-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">🏛️ ¿Tu EBT entra a la Ley de Economía del Conocimiento?</div>
          <div class="caption">Armá la empresa y mirá qué requisitos cumple. Los porcentajes salen del art. 4 de la Ley 27.506.</div>
        </div>
      </div>

      <div class="seg presets">
        @for (p of presets; track p.name) {
          <button (click)="load(p)">{{ p.name }}</button>
        }
      </div>

      <div class="ctlbar">
        <label class="fld">
          <span>Quién se inscribe</span>
          <select (change)="persona.set($any($event.target).value)">
            <option value="juridica" [selected]="persona() === 'juridica'">Persona jurídica (SA, SRL, SAS) constituida en el país</option>
            <option value="mono" [selected]="persona() === 'mono'">Persona humana (monotributista)</option>
            <option value="sin" [selected]="persona() === 'sin'">Emprendimiento todavía no constituido</option>
          </select>
        </label>
        <label class="fld">
          <span>Actividad principal</span>
          <select (change)="act.set($any($event.target).value)">
            @for (a of acts; track a.k) {
              <option [value]="a.k" [selected]="a.k === act()">{{ a.t }}</option>
            }
          </select>
        </label>
        <label class="fld">
          <span>Tamaño (Ley 24.467)</span>
          <select (change)="size.set($any($event.target).value)">
            <option value="micro" [selected]="size() === 'micro'">Micro empresa</option>
            <option value="pyme" [selected]="size() === 'pyme'">Pequeña o mediana</option>
            <option value="grande" [selected]="size() === 'grande'">Grande</option>
          </select>
        </label>
      </div>

      <div class="ctlbar">
        <label class="chk"><input type="checkbox" [checked]="alDia()" (change)="alDia.set($any($event.target).checked)" /> Al día con obligaciones fiscales, laborales, gremiales y previsionales</label>
        <label class="chk"><input type="checkbox" [checked]="noFactura()" (change)="noFactura.set($any($event.target).checked)" /> Todavía no factura (está en desarrollo)</label>
        <label class="chk"><input type="checkbox" [checked]="calidad()" (change)="calidad.set($any($event.target).checked)" /> Tiene una norma de calidad o acredita mejora continua</label>
      </div>

      <div class="ctlbar">
        <label class="sld" [class.off]="noFactura()">
          <span>Facturación de actividades promovidas: <b>{{ fact() }}%</b></span>
          <input type="range" min="0" max="100" step="5" [value]="fact()" [disabled]="noFactura()" (input)="fact.set(val($event))" />
        </label>
        <label class="sld">
          <span>Capacitación: <b>{{ num(cap(), 1) }}%</b> de la masa salarial</span>
          <input type="range" min="0" max="8" step="0.5" [value]="cap()" (input)="cap.set(val($event))" />
        </label>
        <label class="sld">
          <span>I+D: <b>{{ num(id(), 1) }}%</b> de la facturación</span>
          <input type="range" min="0" max="6" step="0.5" [value]="id()" (input)="id.set(val($event))" />
        </label>
        <label class="sld">
          <span>Exportaciones: <b>{{ exp() }}%</b> de la facturación</span>
          <input type="range" min="0" max="100" step="1" [value]="exp()" (input)="exp.set(val($event))" />
        </label>
      </div>

      <div class="cols">
        <div>
          <div class="sub">Requisitos de base</div>
          @for (c of base(); track c.label) {
            <div class="row" [class.ok]="c.ok"><span class="mark">{{ c.ok ? '✔' : '✗' }}</span><div><b>{{ c.label }}</b><small>{{ c.detail }}</small></div></div>
          }
        </div>
        <div>
          <div class="sub">Al menos 2 de 3 · cumple <b [class.good]="extraCount() >= 2">{{ extraCount() }}</b></div>
          @for (c of extra(); track c.label) {
            <div class="row" [class.ok]="c.ok"><span class="mark">{{ c.ok ? '✔' : '✗' }}</span><div><b>{{ c.label }}</b><small>{{ c.detail }}</small></div></div>
          }
        </div>
      </div>

      <div class="kpis">
        <div class="kpi" [class.good]="eligible()" [class.bad]="!eligible()">
          <div class="k">Resultado</div>
          <div class="v">{{ eligible() ? 'Entra al régimen' : 'No entra' }}</div>
          <div class="s">{{ eligible() ? 'Cumple la base y ' + extraCount() + ' de 3 adicionales' : failReason() }}</div>
        </div>
        @if (eligible()) {
          <div class="kpi info">
            <div class="k">Reducción de Ganancias</div>
            <div class="v">{{ ganancias() }}%</div>
            <div class="s">Por ser {{ sizeName() }}</div>
          </div>
          <div class="kpi info">
            <div class="k">Bono de crédito fiscal</div>
            <div class="v">hasta 70%</div>
            <div class="s">De las contribuciones patronales; 80% si incorpora personal de los grupos promovidos</div>
          </div>
          <div class="kpi" [class.good]="exp() > 0" [class.warn]="exp() === 0">
            <div class="k">Bono contra Ganancias</div>
            <div class="v">{{ exp() > 0 ? 'Sí' : 'No' }}</div>
            <div class="s">Solo si acredita exportaciones</div>
          </div>
        }
      </div>

      <div class="status" [class.good]="eligible()" [class.bad]="!eligible()">
        <span [innerHTML]="explain()"></span>
      </div>
    </div>
  `,
  styles: `
    .presets { margin-bottom: 12px; }
    .chk { display: flex; align-items: flex-start; gap: 8px; font-size: 0.85rem; color: var(--text); cursor: pointer; line-height: 1.35; }
    .chk input { accent-color: #1f6feb; margin-top: 3px; flex-shrink: 0; }
    .sld.off { opacity: 0.45; }
    .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 6px; }
    .sub { font-weight: 700; color: #fff; font-size: 0.9rem; margin-bottom: 6px; }
    .sub b { color: #ef9a9a; font-family: Consolas, monospace; }
    .sub b.good { color: #7ee787; }
    .row { display: flex; gap: 10px; align-items: flex-start; background: #10151f; border: 1px solid var(--border); border-left: 3px solid #ef5350; border-radius: 8px; padding: 7px 10px; margin-bottom: 6px; }
    .row.ok { border-left-color: #2ea043; }
    .row .mark { color: #ef9a9a; font-weight: 800; width: 14px; flex-shrink: 0; }
    .row.ok .mark { color: #7ee787; }
    .row b { display: block; font-size: 0.86rem; color: var(--text); }
    .row small { display: block; font-size: 0.76rem; color: var(--text-dim); line-height: 1.35; }
    @media (max-width: 760px) { .cols { grid-template-columns: 1fr; } }
  `,
})
export class EdcDetail {
  readonly num = num;
  readonly val = val;
  readonly presets = PRESETS;
  readonly acts = ACTS;

  readonly persona = signal<Persona>('juridica');
  readonly size = signal<Size>('pyme');
  readonly act = signal<Act>('software');
  readonly alDia = signal(true);
  readonly noFactura = signal(false);
  readonly fact = signal(85);
  readonly calidad = signal(true);
  readonly cap = signal(1);
  readonly id = signal(0);
  readonly exp = signal(25);

  load(p: Preset): void {
    this.persona.set(p.persona);
    this.size.set(p.size);
    this.act.set(p.act);
    this.alDia.set(p.alDia);
    this.noFactura.set(p.noFactura);
    this.fact.set(p.fact);
    this.calidad.set(p.calidad);
    this.cap.set(p.cap);
    this.id.set(p.id);
    this.exp.set(p.exp);
  }

  /** los servicios profesionales (inciso e) usan siempre los porcentajes de gran empresa */
  readonly mins = computed(() => (this.act() === 'prof' ? MIN.grande : MIN[this.size()]));
  readonly sizeName = computed(() => ({ micro: 'micro empresa', pyme: 'PyME', grande: 'gran empresa' })[this.size()]);
  readonly ganancias = computed(() => GANANCIAS[this.size()]);

  readonly base = computed<Check[]>(() => {
    const p = this.persona();
    const auto = this.act() === 'auto';
    return [
      {
        label: 'Persona jurídica constituida o habilitada en el país',
        ok: p === 'juridica',
        detail: p === 'mono' ? 'El monotributista es una persona humana: no puede inscribirse.' : p === 'sin' ? 'Primero hay que constituir la sociedad.' : 'SA, SRL o SAS: cumple.',
      },
      {
        label: 'Al día con sus obligaciones',
        ok: this.alDia(),
        detail: 'Fiscales, laborales, gremiales y previsionales, con certificado de libre deuda.',
      },
      {
        label: 'Actividad promovida como actividad principal',
        ok: !auto,
        detail: auto ? 'Autodesarrollo (art. 5): lo hecho para empresas del grupo no computa.' : 'Está en la lista del art. 2.',
      },
      {
        label: this.noFactura() ? 'Acredita que desarrolla la actividad' : '70% de la facturación en actividades promovidas',
        ok: !auto && (this.noFactura() || this.fact() >= 70),
        detail: this.noFactura() ? 'Si todavía no factura, alcanza con acreditar el desarrollo de forma fehaciente.' : 'Tiene ' + this.fact() + '%; el mínimo es 70%.',
      },
    ];
  });

  readonly extra = computed<Check[]>(() => {
    const m = this.mins();
    const inv = this.cap() >= m.cap || this.id() >= m.id;
    return [
      { label: '1. Calidad o mejora continua', ok: this.calidad(), detail: 'Norma de calidad reconocida o mejoras acreditadas.' },
      {
        label: '2. Inversión en capacitación o I+D',
        ok: inv,
        detail: 'Capacitación ≥ ' + m.cap + '% de la masa salarial (tiene ' + num(this.cap(), 1) + '%) o I+D ≥ ' + m.id + '% de la facturación (tiene ' + num(this.id(), 1) + '%).',
      },
      { label: '3. Exportaciones', ok: this.exp() >= m.exp, detail: 'Mínimo ' + m.exp + '% de la facturación; tiene ' + this.exp() + '%.' },
    ];
  });

  readonly extraCount = computed(() => this.extra().filter((c) => c.ok).length);
  readonly eligible = computed(() => this.base().every((c) => c.ok) && this.extraCount() >= 2);

  readonly failReason = computed(() => {
    const miss = this.base().find((c) => !c.ok);
    if (miss) return 'Falla: ' + miss.label.toLowerCase();
    return 'Cumple ' + this.extraCount() + ' de 3 adicionales; necesita 2';
  });

  readonly explain = computed(() => {
    const parts: string[] = [];
    if (this.persona() === 'mono') {
      parts.push('<strong>Un monotributista no puede entrar</strong>: el régimen es solo para personas jurídicas. Es pregunta de parcial.');
    }
    if (this.act() === 'prof') {
      parts.push('Al ser <strong>servicios profesionales</strong> (inciso e), se le aplican los porcentajes de <strong>gran empresa</strong> (5% capacitación, 3% I+D, 13% exportaciones), sea cual sea su tamaño.');
    }
    if (this.act() === 'auto') {
      parts.push('El <strong>autodesarrollo</strong> queda afuera: software hecho para uso propio o para empresas vinculadas no cuenta como actividad promovida.');
    }
    if (this.noFactura() && this.persona() === 'juridica' && this.act() !== 'auto') {
      parts.push('Una EBT constituida que <strong>todavía no factura</strong> puede entrar acreditando que desarrolla la actividad.');
    }
    if (this.eligible()) {
      if (this.exp() < this.mins().exp) parts.push('Fijate que entra <strong>sin cumplir el requisito de exportar</strong>: exportar no es obligatorio, es uno de los tres.');
      parts.push('Para quedarse tiene que <strong>revalidar cada 2 años</strong> (y mantener o aumentar su nómina), además de los controles anuales y las auditorías.');
    } else if (!parts.length) {
      parts.push('Para entrar hace falta cumplir <strong>todos</strong> los requisitos de base y <strong>al menos 2</strong> de los 3 adicionales.');
    }
    return parts.join(' ');
  });
}
