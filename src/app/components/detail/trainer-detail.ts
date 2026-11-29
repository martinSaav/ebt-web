import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

/*
 * Entrenador de cuentas, en dos modos:
 *  - 'clasificar': dada una cuenta, decir si es Activo, Pasivo, PN, Ingreso o Egreso;
 *  - 'debehaber': dado un hecho, decir si la cuenta marcada va al Debe o al Haber;
 *  - 'actos': dada una situación, decir si es hecho natural, acto jurídico, ilícito, etc.
 */

interface Item {
  /** lo que se pregunta */
  q: string;
  /** contexto opcional, arriba de la pregunta */
  ctx?: string;
  ans: string;
  why: string;
}

const CLASIF: Item[] = [
  { q: 'Disponibilidades (caja)', ans: 'A', why: 'Es un bien: plata en efectivo. Activo corriente, el más líquido de todos.' },
  { q: 'Cuenta corriente bancaria', ans: 'A', why: 'Plata en el banco: activo corriente (disponibilidades).' },
  { q: 'Plazo fijo', ans: 'A', why: 'Es una inversión: activo corriente. Constituirlo es activo contra activo, no un gasto.' },
  { q: 'Créditos por ventas', ans: 'A', why: 'Lo que deben los clientes es un derecho: activo corriente.' },
  { q: 'Bienes de cambio', ans: 'A', why: 'El stock para vender: activo corriente.' },
  { q: 'Bienes de uso', ans: 'A', why: 'Lo que se usa y no se vende (equipos, servidores): activo no corriente.' },
  { q: 'IVA crédito fiscal', ans: 'A', why: 'El IVA de las compras es un derecho contra el Estado: activo. Nunca es resultado.' },
  { q: 'Gastos pagados por adelantado (cargos diferidos)', ans: 'A', why: 'Todavía no se consumieron: son un activo no corriente.' },
  { q: 'Amortizaciones acumuladas', ans: 'A', why: 'Es una cuenta regularizadora del activo: va dentro del activo, restando al bien de uso.' },
  { q: 'Software propio activado', ans: 'A', why: 'El software propio puede activarse: deja de ser gasto y pasa a ser un bien.' },
  { q: 'Deudas bancarias', ans: 'P', why: 'Obligación con un tercero (el banco): pasivo.' },
  { q: 'Proveedores (deudas comerciales)', ans: 'P', why: 'Obligación con terceros: pasivo corriente.' },
  { q: 'Sueldos a pagar', ans: 'P', why: 'El sueldo ya se devengó pero no se pagó: es una deuda con los empleados, pasivo.' },
  { q: 'Deudas previsionales (cargas sociales a pagar)', ans: 'P', why: 'Obligación con el Estado: pasivo.' },
  { q: 'IVA débito fiscal', ans: 'P', why: 'El IVA de las ventas se le debe al Estado: pasivo. La empresa lo recauda, no lo gana.' },
  { q: 'Ingresos cobrados por adelantado (deferred revenues)', ans: 'P', why: 'Plata cobrada por un servicio todavía no prestado: es una deuda, no un ingreso.' },
  { q: 'Previsión para juicios laborales', ans: 'P', why: 'No se conoce ni el monto ni la fecha, pero es una obligación probable con terceros: pasivo.' },
  { q: 'Provisión de aguinaldo', ans: 'P', why: 'Se conoce la fecha y se estima el monto: es una provisión, dentro del pasivo.' },
  { q: 'Capital social', ans: 'PN', why: 'Lo que aportaron los socios: patrimonio neto.' },
  { q: 'Reserva legal', ans: 'PN', why: 'Ganancias que no se distribuyen: patrimonio neto. Ojo: no es plata guardada.' },
  { q: 'Utilidades del ejercicio', ans: 'PN', why: 'El resultado del período entra como una línea del PN. Es el puente entre el Cuadro de Resultados y el Balance.' },
  { q: 'Ventas', ans: 'I', why: 'Aumenta el patrimonio: ingreso (cuenta transitoria).' },
  { q: 'Intereses ganados', ans: 'I', why: 'El interés del plazo fijo aumenta el patrimonio: ingreso.' },
  { q: 'Costo de ventas', ans: 'E', why: 'Disminuye el patrimonio: egreso.' },
  { q: 'Sueldos de administración y ventas', ans: 'E', why: 'El gasto en sueldos es un egreso. (La deuda con el empleado, "Sueldos a pagar", es otra cuenta y es pasivo.)' },
  { q: 'Alquileres pagados', ans: 'E', why: 'Egreso: se registra por el neto, sin el IVA.' },
  { q: 'Intereses pagados', ans: 'E', why: 'El costo del préstamo: egreso. El capital que se devuelve no es egreso, cancela pasivo.' },
  { q: 'Amortización de bienes de uso', ans: 'E', why: 'El desgaste del mes es un egreso, aunque no salga plata de la caja.' },
  { q: 'Impuesto a las ganancias', ans: 'E', why: 'Es la última línea del Cuadro de Resultados: egreso.' },
];

const DEBEHABER: Item[] = [
  { ctx: 'Comprás computadoras por $500.000 + IVA', q: 'Bienes de uso', ans: 'D', why: 'Aumenta un activo → Debe. Y por $500.000, el neto: el IVA va aparte.' },
  { ctx: 'Comprás computadoras por $500.000 + IVA', q: 'IVA crédito fiscal', ans: 'D', why: 'El crédito fiscal es un activo que aumenta → Debe.' },
  { ctx: 'Comprás computadoras y pagás por transferencia', q: 'Cuenta corriente', ans: 'H', why: 'Disminuye un activo → Haber.' },
  { ctx: 'Vendés $1.000.000 + IVA y cobrás por transferencia', q: 'Ventas', ans: 'H', why: 'Aumenta un ingreso → Haber. "Las ganancias se acreditan".' },
  { ctx: 'Vendés $1.000.000 + IVA y cobrás por transferencia', q: 'IVA débito fiscal', ans: 'H', why: 'Aumenta un pasivo (le debés ese IVA al Estado) → Haber.' },
  { ctx: 'Vendés $1.000.000 + IVA y cobrás por transferencia', q: 'Cuenta corriente', ans: 'D', why: 'Aumenta un activo → Debe, por $1.210.000.' },
  { ctx: 'Vendés $500.000 + IVA a cobrar en 15 días', q: 'Créditos por ventas', ans: 'D', why: 'Nace un derecho a cobrar: aumenta un activo → Debe.' },
  { ctx: 'Devengás los sueldos del mes, que se pagan a fin de mes', q: 'Sueldos de adm. y ventas', ans: 'D', why: 'Aumenta un egreso → Debe. "Las pérdidas se debitan".' },
  { ctx: 'Devengás los sueldos del mes, que se pagan a fin de mes', q: 'Sueldos a pagar', ans: 'H', why: 'Aumenta un pasivo → Haber.' },
  { ctx: 'Pagás los sueldos que estaban devengados', q: 'Sueldos a pagar', ans: 'D', why: 'Disminuye un pasivo → Debe. No hay egreso en este asiento: ya se registró al devengar.' },
  { ctx: 'Constituís un plazo fijo de $200.000', q: 'Plazo fijo', ans: 'D', why: 'Aumenta un activo → Debe. La contrapartida es otro activo (la cuenta corriente) que baja.' },
  { ctx: 'El plazo fijo capitaliza $20.000 de interés', q: 'Intereses ganados', ans: 'H', why: 'Aumenta un ingreso → Haber. El plazo fijo (activo) sube por el Debe.' },
  { ctx: 'Pagás la cuota del préstamo: $20.000 de capital y $2.000 de interés', q: 'Deudas bancarias', ans: 'D', why: 'Disminuye un pasivo → Debe, solo por el capital ($20.000).' },
  { ctx: 'Pagás la cuota del préstamo: $20.000 de capital y $2.000 de interés', q: 'Intereses pagados', ans: 'D', why: 'Aumenta un egreso → Debe. Solo el interés es resultado.' },
  { ctx: 'El banco te acredita un préstamo de $500.000', q: 'Deudas bancarias', ans: 'H', why: 'Aumenta un pasivo → Haber. No hay ninguna cuenta de resultado: pedir prestado no es ganancia.' },
  { ctx: 'Los socios aportan $1.000.000 de capital', q: 'Capital social', ans: 'H', why: 'Aumenta el patrimonio neto → Haber.' },
  { ctx: 'Un cliente te paga una factura que debía', q: 'Créditos por ventas', ans: 'H', why: 'Disminuye un activo → Haber. Es activo contra activo: el resultado ya se había registrado al devengar.' },
  { ctx: 'Registrás la amortización mensual de las computadoras', q: 'Amortizaciones acumuladas', ans: 'H', why: 'Es la regularizadora del activo: al crecer, baja el activo → Haber. El egreso va al Debe.' },
  { ctx: 'Comprás un servidor de $200.000 + IVA a pagar en 30 días', q: 'Deudas comerciales', ans: 'H', why: 'Aumenta un pasivo → Haber, por $242.000 (con el IVA: eso es lo que le debés al proveedor).' },
  { ctx: 'Pagás $50.000 de una fiesta en efectivo', q: 'Disponibilidades', ans: 'H', why: 'Disminuye un activo → Haber. El gasto va al Debe.' },
];

/* hechos y actos jurídicos (CCyCN arts. 257 a 261), con casos de los parciales */
const ACTOS: Item[] = [
  { q: 'Un rayo incendia el galpón asegurado de la empresa', ans: 'N', why: 'No interviene una persona: es un hecho de la naturaleza. Igual es jurídico, porque activa el seguro.' },
  { q: 'Una pandemia restringe la circulación y demora las entregas', ans: 'N', why: 'Hecho de la naturaleza con consecuencias jurídicas (puede justificar un incumplimiento).' },
  { q: 'Muere uno de los socios fundadores', ans: 'N', why: 'La muerte es un hecho natural, y es jurídico: abre la sucesión y afecta a la sociedad.' },
  { q: 'Tus padres te donan un departamento, lo aceptás y lo ponen a tu nombre', ans: 'AJ', why: 'Acto voluntario y lícito que busca de forma inmediata transferir un derecho: acto jurídico (caso del parcial).' },
  { q: 'La EBT firma el contrato de alquiler de su oficina', ans: 'AJ', why: 'Las partes buscan crear derechos y obligaciones: acto jurídico. Todo contrato lo es.' },
  { q: 'Dos personas contraen matrimonio', ans: 'AJ', why: 'Acto voluntario y lícito que crea una relación jurídica: acto jurídico.' },
  { q: 'Los socios constituyen una SAS', ans: 'AJ', why: 'Buscan crear una persona jurídica: acto jurídico.' },
  { q: 'Salís de viaje en auto hacia Bahía Blanca', ans: 'NO', why: 'No nace, cambia ni se extingue ninguna relación jurídica: ni siquiera es un hecho jurídico (caso del parcial).' },
  { q: 'Encontrás una billetera en la calle y la levantás', ans: 'S', why: 'Acto voluntario y lícito que genera consecuencias (tenés que devolverla) sin que las hayas buscado: acto lícito simple.' },
  { q: 'Pintás un cuadro y nace tu derecho de autor', ans: 'S', why: 'No pintaste para adquirir un derecho, pero lo adquiriste: acto lícito simple, no acto jurídico.' },
  { q: 'Un empleado choca el auto de la empresa por manejar mirando el celular', ans: 'IL', why: 'Daño por negligencia (culpa): hecho ilícito, un cuasi-delito.' },
  { q: 'Un socio desvía fondos de la empresa a su cuenta a propósito', ans: 'IL', why: 'Daño con intención (dolo): hecho ilícito, un delito.' },
  { q: 'Un chico de 8 años rompe la vidriera de un local', ans: 'INV', why: 'El acto ilícito de un menor de 10 años es involuntario: le falta discernimiento.' },
  { q: 'Una persona privada de la razón firma un pagaré', ans: 'INV', why: 'Quien está privado de la razón no tiene discernimiento: el acto es involuntario.' },
  { q: 'Un chico de 11 años compra un celular con sus ahorros', ans: 'INV', why: 'El acto lícito de un menor de 13 años es involuntario por falta de discernimiento.' },
];

/* costos de un proyecto de la EBT: fijo o variable (con el volumen) y directo o indirecto (respecto del producto) */
const COSTOS: Item[] = [
  { ctx: 'Para el producto de la EBT', q: 'Sueldo mensual del desarrollador asignado full time a ese producto', ans: 'FD', why: 'Se paga igual se venda lo que se venda (fijo) y se puede rastrear al producto (directo).' },
  { ctx: 'Para el producto de la EBT', q: 'Alquiler de la oficina', ans: 'FI', why: 'No cambia con las ventas (fijo) y lo comparten todos los productos (indirecto).' },
  { ctx: 'Para el producto de la EBT', q: 'Servidores en la nube que escalan con el uso de ese producto', ans: 'VD', why: 'Más usuarios, más servidores (variable), y son solo de ese producto (directo).' },
  { ctx: 'Para el producto de la EBT', q: 'Comisión del vendedor por cada licencia vendida del producto', ans: 'VD', why: 'Crece con cada venta (variable) y se atribuye al producto (directo).' },
  { ctx: 'Para el producto de la EBT', q: 'Licencia anual del software de gestión contable', ans: 'FI', why: 'Es el ejemplo de costo fijo que tomó un parcial: se paga igual. Y sirve a toda la empresa (indirecto).' },
  { ctx: 'Para el producto de la EBT', q: 'Comisión de la pasarela de pagos: 3% de cada venta del producto', ans: 'VD', why: 'Un porcentaje de cada venta: variable y directo.' },
  { ctx: 'Para el producto de la EBT', q: 'Sueldo del contador de la empresa', ans: 'FI', why: 'Fijo, y es un costo de operación (administración) que no se rastrea a un producto.' },
  { ctx: 'Para el producto de la EBT', q: 'Seguro de responsabilidad civil de la empresa', ans: 'FI', why: 'Prima fija que cubre a toda la empresa.' },
  { ctx: 'Para el producto de la EBT', q: 'API de mapas que se paga por consulta y solo usa ese producto', ans: 'VD', why: 'Se paga por uso (variable) y solo la usa ese producto (directo).' },
  { ctx: 'Para el producto de la EBT', q: 'Horas extra de los devs para terminar ese producto', ans: 'VD', why: 'Dependen del trabajo que exija el producto (variable) y se le atribuyen (directo).' },
  { ctx: 'Para el producto de la EBT', q: 'Electricidad de toda la oficina', ans: 'VI', why: 'Varía con el uso, pero no se puede rastrear a un producto en particular: variable e indirecto.' },
  { ctx: 'Para el producto de la EBT', q: 'Packaging de cada dispositivo vendido', ans: 'VD', why: 'Uno por unidad vendida: variable y directo.' },
  { ctx: 'Para el producto de la EBT', q: 'Hosting con tarifa plana que comparten todos los productos', ans: 'FI', why: 'Tarifa plana (fijo) compartida (indirecto).' },
  { ctx: 'Para el producto de la EBT', q: 'Licencia anual de un software de diseño que solo usa el equipo de ese producto', ans: 'FD', why: 'Se paga igual por año (fijo), pero es exclusiva de ese producto (directo).' },
];

const OPTS: Record<string, { k: string; t: string }[]> = {
  clasificar: [
    { k: 'A', t: 'Activo' },
    { k: 'P', t: 'Pasivo' },
    { k: 'PN', t: 'Patrimonio Neto' },
    { k: 'I', t: 'Ingreso' },
    { k: 'E', t: 'Egreso' },
  ],
  debehaber: [
    { k: 'D', t: 'Debe' },
    { k: 'H', t: 'Haber' },
  ],
  actos: [
    { k: 'N', t: 'Hecho de la naturaleza' },
    { k: 'INV', t: 'Hecho humano involuntario' },
    { k: 'S', t: 'Acto lícito simple' },
    { k: 'AJ', t: 'Acto jurídico' },
    { k: 'IL', t: 'Hecho ilícito' },
    { k: 'NO', t: 'No es hecho jurídico' },
  ],
  costos: [
    { k: 'FD', t: 'Fijo y directo' },
    { k: 'FI', t: 'Fijo e indirecto' },
    { k: 'VD', t: 'Variable y directo' },
    { k: 'VI', t: 'Variable e indirecto' },
  ],
};

type Mode = 'clasificar' | 'debehaber' | 'actos' | 'costos';

const DATA: Record<Mode, Item[]> = { clasificar: CLASIF, debehaber: DEBEHABER, actos: ACTOS, costos: COSTOS };

const HEAD: Record<Mode, { title: string; caption: string }> = {
  clasificar: { title: '🗂️ ¿Qué tipo de cuenta es?', caption: 'Clasificá cada cuenta. Es el paso previo a poder armar un asiento.' },
  debehaber: { title: '↔️ ¿Debe o Haber?', caption: 'Para cada hecho, decidí de qué lado va la cuenta marcada.' },
  actos: { title: '⚖️ ¿Hecho o acto jurídico?', caption: 'Clasificá cada situación según el Código Civil y Comercial.' },
  costos: { title: '🧾 ¿Qué tipo de costo es?', caption: 'Fijo o variable según el volumen; directo o indirecto respecto del producto.' },
};

function shuffled<T>(a: T[]): T[] {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

@Component({
  selector: 'app-trainer-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">{{ head().title }}</div>
          <div class="caption">{{ head().caption }}</div>
        </div>
        <div class="chips">
          <div class="chip good">Aciertos: <b>{{ score() }}</b> / {{ done() }}</div>
          <div class="chip">Racha: <b>{{ streak() }}</b></div>
        </div>
      </div>

      @if (finished()) {
        <div class="result">
          <div class="rbig">{{ score() === total() ? '🏆' : score() >= total() * 0.75 ? '🎉' : '📚' }}</div>
          <div class="rscore">{{ score() }} / {{ total() }}</div>
          <button class="ctl pri" (click)="restart()">↺ Otra vuelta</button>
        </div>
      } @else {
        <div class="card">
          <div class="prog">{{ idx() + 1 }} de {{ total() }}</div>
          @if (current().ctx) {
            <div class="ctx">{{ current().ctx }}</div>
          }
          <div class="acc">{{ current().q }}</div>
          <div class="opts">
            @for (o of opts(); track o.k) {
              <button
                class="opt"
                [class.correct]="picked() !== null && o.k === current().ans"
                [class.wrong]="picked() === o.k && o.k !== current().ans"
                [disabled]="picked() !== null"
                (click)="pick(o.k)"
              >
                {{ o.t }}
              </button>
            }
          </div>
          @if (picked() !== null) {
            <div class="status" [class.good]="picked() === current().ans" [class.bad]="picked() !== current().ans">
              <strong>{{ picked() === current().ans ? '¡Correcto!' : 'No.' }}</strong> {{ current().why }}
            </div>
            <div class="actions">
              <button class="ctl pri" (click)="next()">{{ idx() === total() - 1 ? 'Ver resultado →' : 'Siguiente →' }}</button>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: `
    .card { background: #10151f; border: 1px solid var(--border); border-radius: 12px; padding: 18px; }
    .prog { font-size: 0.72rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 8px; }
    .ctx { color: var(--text-dim); font-size: 0.95rem; margin-bottom: 4px; }
    .acc { font-size: 1.25rem; font-weight: 700; color: #fff; margin-bottom: 16px; line-height: 1.3; }
    .opts { display: flex; flex-wrap: wrap; gap: 8px; }
    .opt {
      flex: 1 1 120px; background: var(--panel-2); border: 1.5px solid var(--border); border-radius: 10px;
      padding: 12px 14px; cursor: pointer; color: var(--text); font: inherit; font-size: 0.95rem; font-weight: 600; transition: all 0.15s;
    }
    .opt:hover:not(:disabled) { border-color: #1f6feb; }
    .opt:disabled { cursor: default; opacity: 0.75; }
    .opt.correct { border-color: #2ea043; background: rgba(46, 160, 67, 0.16); opacity: 1; color: #7ee787; }
    .opt.wrong { border-color: #ef5350; background: rgba(239, 83, 80, 0.14); opacity: 1; color: #ef9a9a; }
    .actions { display: flex; justify-content: flex-end; margin-top: 12px; }
    .result { text-align: center; padding: 26px 16px; }
    .rbig { font-size: 3rem; line-height: 1; }
    .rscore { font-size: 1.8rem; font-weight: 800; color: #ffd54f; margin: 8px 0 16px; font-family: Consolas, monospace; }
  `,
})
export class TrainerDetail {
  readonly mode = input<Mode>('clasificar');
  readonly head = computed(() => HEAD[this.mode()]);

  /** cambia en cada vuelta para volver a mezclar */
  private readonly round = signal(0);
  readonly items = computed(() => {
    this.round();
    return shuffled(DATA[this.mode()]).slice(0, 12);
  });
  readonly opts = computed(() => OPTS[this.mode()]);
  readonly total = computed(() => this.items().length);

  readonly idx = signal(0);
  readonly picked = signal<string | null>(null);
  readonly score = signal(0);
  readonly done = signal(0);
  readonly streak = signal(0);

  readonly finished = computed(() => this.idx() >= this.total());
  readonly current = computed(() => this.items()[Math.min(this.idx(), this.total() - 1)]);

  pick(k: string): void {
    if (this.picked() !== null) return;
    this.picked.set(k);
    this.done.update((n) => n + 1);
    if (k === this.current().ans) {
      this.score.update((n) => n + 1);
      this.streak.update((n) => n + 1);
    } else {
      this.streak.set(0);
    }
  }

  next(): void {
    this.picked.set(null);
    this.idx.update((n) => n + 1);
  }

  restart(): void {
    this.idx.set(0);
    this.picked.set(null);
    this.score.set(0);
    this.done.set(0);
    this.streak.set(0);
    this.round.update((n) => n + 1);
  }
}
