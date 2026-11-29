import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { val } from './fmt';

/*
 * Elegir tipo societario (SRL, SA o SAS) para una EBT, con las reglas de la
 * clase de Contratos y Sociedades: cantidad de socios, unipersonalidad,
 * cotización, actividades que la SAS no puede hacer y rapidez de constitución.
 */

type Kind = 'srl' | 'sa' | 'sas';
type Actividad = 'normal' | 'financiera' | 'concesion';

interface Option {
  k: Kind;
  name: string;
  ok: boolean;
  why: string[];
}

@Component({
  selector: 'app-sociedad-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">🏢 ¿Qué sociedad le conviene a tu EBT?</div>
          <div class="caption">Contá cómo es el proyecto y mirá qué tipos son posibles y cuál conviene.</div>
        </div>
      </div>

      <div class="ctlbar">
        <label class="sld">
          <span>Socios fundadores: <b>{{ socios() }}</b></span>
          <input type="range" min="1" max="80" step="1" [value]="socios()" (input)="socios.set(val($event))" />
        </label>
        <label class="fld">
          <span>Actividad</span>
          <select (change)="actividad.set($any($event.target).value)">
            <option value="normal" [selected]="actividad() === 'normal'">Producto o servicio tecnológico</option>
            <option value="financiera" [selected]="actividad() === 'financiera'">Entidad financiera</option>
            <option value="concesion" [selected]="actividad() === 'concesion'">Concesión de un servicio público</option>
          </select>
        </label>
      </div>
      <div class="ctlbar">
        <label class="chk"><input type="checkbox" [checked]="rapido()" (change)="rapido.set($any($event.target).checked)" /> Quiero constituirla rápido y online</label>
        <label class="chk"><input type="checkbox" [checked]="bolsa()" (change)="bolsa.set($any($event.target).checked)" /> A futuro quiero cotizar en bolsa</label>
        <label class="chk"><input type="checkbox" [checked]="clases()" (change)="clases.set($any($event.target).checked)" /> Quiero dar a inversores acciones con distintos derechos</label>
      </div>

      <div class="opts">
        @for (o of options(); track o.k) {
          <div class="opt" [class.ok]="o.ok" [class.best]="o.k === best()">
            <div class="oh">
              <span class="on">{{ o.name }}</span>
              @if (o.k === best()) { <span class="tag">Recomendada</span> }
              @else if (!o.ok) { <span class="tag no">No se puede</span> }
            </div>
            <ul>
              @for (w of o.why; track $index) { <li>{{ w }}</li> }
            </ul>
          </div>
        }
      </div>

      <div class="status good">
        <span [innerHTML]="bestText()"></span>
      </div>
    </div>
  `,
  styles: `
    .chk { display: flex; align-items: flex-start; gap: 8px; font-size: 0.85rem; color: var(--text); cursor: pointer; line-height: 1.35; }
    .chk input { accent-color: #1f6feb; margin-top: 3px; flex-shrink: 0; }
    .opts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 12px 0; }
    .opt { background: #10151f; border: 1px solid var(--border); border-top: 3px solid #ef5350; border-radius: 10px; padding: 10px 12px; opacity: 0.7; }
    .opt.ok { border-top-color: #58a6ff; opacity: 1; }
    .opt.best { border-color: #2ea043; border-top-color: #2ea043; box-shadow: 0 0 0 1px #2ea04355; }
    .oh { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
    .on { font-weight: 800; color: #fff; font-size: 1.05rem; }
    .tag { font-size: 0.7rem; font-weight: 700; color: #7ee787; border: 1px solid #2ea043; border-radius: 10px; padding: 1px 8px; white-space: nowrap; }
    .tag.no { color: #ef9a9a; border-color: #b23b3b; }
    .opt ul { margin: 0; padding-left: 18px; }
    .opt li { font-size: 0.8rem; color: var(--text-dim); line-height: 1.4; margin-bottom: 3px; }
    @media (max-width: 760px) { .opts { grid-template-columns: 1fr; } }
  `,
})
export class SociedadDetail {
  readonly val = val;

  readonly socios = signal(3);
  readonly actividad = signal<Actividad>('normal');
  readonly rapido = signal(true);
  readonly bolsa = signal(false);
  readonly clases = signal(false);

  readonly options = computed<Option[]>(() => {
    const n = this.socios();
    const act = this.actividad();

    const srl: string[] = [];
    let srlOk = true;
    if (n === 1) {
      srlOk = false;
      srl.push('La sociedad unipersonal solo puede ser SA (o SAS): una SRL necesita al menos 2 socios.');
    }
    if (n > 50) {
      srlOk = false;
      srl.push('Admite como máximo 50 socios.');
    }
    if (this.bolsa()) {
      srlOk = false;
      srl.push('Su capital está en cuotas, no en acciones: no puede cotizar en bolsa.');
    }
    if (this.clases()) srl.push('Cada cuota da un voto: no hay clases de acciones para inversores.');
    if (srlOk) srl.push('Simple y con responsabilidad limitada: pensada para PyMEs y empresas familiares.');

    const sa: string[] = [];
    if (n === 1) sa.push('Puede ser unipersonal: SAU.');
    if (this.bolsa()) sa.push('Es el tipo que puede cotizar en bolsa.');
    if (this.clases()) sa.push('Puede tener clases de acciones con distintos derechos.');
    if (act !== 'normal') sa.push('Puede ser entidad financiera o concesionaria, con sindicatura obligatoria (art. 299).');
    sa.push('Más requisitos, constitución más costosa y más controles. Directorio de hasta 3 años.');

    const sas: string[] = [];
    let sasOk = true;
    if (act === 'financiera') {
      sasOk = false;
      sas.push('Una SAS no puede ser entidad financiera.');
    }
    if (act === 'concesion') {
      sasOk = false;
      sas.push('Una SAS no puede explotar concesiones ni servicios públicos.');
    }
    if (this.bolsa()) sas.push('La clase presenta a la SA como el tipo que cotiza: para salir a bolsa, conviene SA.');
    if (sasOk) {
      sas.push('Constitución digital con firma digital: CUIT en 24 horas. Libros y actas digitales.');
      if (n === 1) sas.push('Puede tener un solo socio.');
      sas.push('Capital mínimo: 2 salarios mínimos vitales y móviles. Fiscalización optativa.');
    }

    return [
      { k: 'srl', name: 'SRL', ok: srlOk, why: srl },
      { k: 'sa', name: 'SA', ok: true, why: sa },
      { k: 'sas', name: 'SAS', ok: sasOk, why: sas },
    ];
  });

  readonly best = computed<Kind>(() => {
    const ok = (k: Kind) => this.options().find((o) => o.k === k)!.ok;
    if (this.actividad() !== 'normal' || this.bolsa()) return 'sa';
    if (this.rapido() && ok('sas')) return 'sas';
    if (this.clases()) return ok('sas') ? 'sas' : 'sa';
    if (ok('srl')) return 'srl';
    return ok('sas') ? 'sas' : 'sa';
  });

  readonly bestText = computed(() => {
    const b = this.best();
    const head =
      b === 'sa'
        ? 'Conviene una <strong>SA</strong>' + (this.bolsa() ? ': es la que puede cotizar en bolsa.' : this.actividad() !== 'normal' ? ': la SAS no puede hacer esa actividad.' : '.')
        : b === 'sas'
          ? 'Conviene una <strong>SAS</strong>: se constituye en un día, online, y tiene acciones para sumar inversores.'
          : 'Conviene una <strong>SRL</strong>: es simple y alcanza para un grupo chico de socios.';
    return head + ' En los tres tipos la <strong>responsabilidad es limitada</strong>: los socios responden solo hasta su aporte.';
  });
}
