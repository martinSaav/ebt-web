import { ChangeDetectionStrategy, Component, computed, input, linkedSignal, signal } from '@angular/core';
import { money, num, pct, val } from './fmt';

/*
 * Conversor de tasas, en dos juegos de pestañas según dónde se use:
 *  - start = 'tna':  TNA → TEA  y  tasas equivalentes;
 *  - start = 'real': tasa real con inflación  y  rendimiento en dólares.
 */

type Tab = 'tna' | 'eq' | 'real' | 'fx';

const FREQS = [
  { m: 1, t: 'Anual' },
  { m: 2, t: 'Semestral' },
  { m: 4, t: 'Trimestral' },
  { m: 6, t: 'Bimestral' },
  { m: 12, t: 'Mensual' },
  { m: 365, t: 'Diaria' },
];

const TAB_NAME: Record<Tab, string> = { tna: 'TNA → TEA', eq: 'Tasas equivalentes', real: 'Tasa real', fx: 'En dólares' };

@Component({
  selector: 'app-tasas-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">{{ start() === 'tna' ? '🔁 Conversor de tasas' : '🌡️ ¿Cuánto gané de verdad?' }}</div>
          <div class="caption">{{ captions[tab()] }}</div>
        </div>
        <div class="seg">
          @for (t of tabs(); track t) {
            <button [class.on]="tab() === t" (click)="tab.set(t)">{{ names[t] }}</button>
          }
        </div>
      </div>

      @switch (tab()) {
        @case ('tna') {
          <div class="ctlbar">
            <label class="fld">
              <span>TNA (%)</span>
              <input type="number" min="0" step="0.1" [value]="tna()" (input)="tna.set(val($event))" />
            </label>
            <label class="fld">
              <span>Capitalización</span>
              <select [value]="m()" (change)="m.set(val($event))">
                @for (f of freqs; track f.m) {
                  <option [value]="f.m" [selected]="f.m === m()">{{ f.t }} ({{ f.m }} por año)</option>
                }
              </select>
            </label>
            <div class="presets">
              <button class="ctl" (click)="tna.set(16); m.set(4)">16% trimestral</button>
              <button class="ctl" (click)="tna.set(15.8); m.set(12)">15,8% mensual</button>
            </div>
          </div>
          <div class="kpis">
            <div class="kpi">
              <div class="k">Tasa del período</div>
              <div class="v">{{ pct(tna() / 100 / m(), 3) }}</div>
              <div class="s">TNA / m = {{ num(tna(), 2) }}% / {{ m() }}</div>
            </div>
            <div class="kpi warn">
              <div class="k">TEA</div>
              <div class="v">{{ pct(tea(m()), 2) }}</div>
              <div class="s">(1 + TNA/m)<sup>m</sup> − 1</div>
            </div>
            <div class="kpi info">
              <div class="k">Diferencia con la TNA</div>
              <div class="v">{{ num((tea(m()) - tna() / 100) * 100, 2) }} pts</div>
              <div class="s">Lo que agrega la capitalización</div>
            </div>
          </div>
          <div class="tw">
            <table class="wt">
              <tr><th>La misma TNA del {{ num(tna(), 2) }}% capitalizando…</th><th>m</th><th>Tasa del período</th><th>TEA</th></tr>
              @for (f of freqs; track f.m) {
                <tr [class.tot]="f.m === m()">
                  <td>{{ f.t }}</td>
                  <td>{{ f.m }}</td>
                  <td>{{ pct(tna() / 100 / f.m, 3) }}</td>
                  <td>{{ pct(tea(f.m), 2) }}</td>
                </tr>
              }
            </table>
          </div>
          <div class="status">
            La TNA sola es información <strong>incompleta</strong>: la misma TNA da una TEA distinta según cuántas veces capitaliza. Cuanto más seguido
            capitaliza, más alta la TEA. Probá los dos ejemplos de la clase: 16% trimestral y 15,8% mensual dan casi la misma TEA (17%), por eso son
            <strong>equivalentes</strong>.
          </div>
        }

        @case ('eq') {
          <div class="ctlbar">
            <label class="fld">
              <span>Tasa efectiva (%)</span>
              <input type="number" min="0" step="0.1" [value]="e1()" (input)="e1.set(val($event))" />
            </label>
            <label class="fld">
              <span>Es una tasa…</span>
              <select (change)="y1.set(val($event))">
                @for (f of freqs; track f.m) { <option [value]="f.m" [selected]="f.m === y1()">{{ f.t }}</option> }
              </select>
            </label>
            <label class="fld">
              <span>La quiero pasar a…</span>
              <select (change)="y2.set(val($event))">
                @for (f of freqs; track f.m) { <option [value]="f.m" [selected]="f.m === y2()">{{ f.t }}</option> }
              </select>
            </label>
          </div>
          <div class="kpis">
            <div class="kpi good">
              <div class="k">Tasa equivalente (correcta)</div>
              <div class="v">{{ pct(eqOk(), 3) }}</div>
              <div class="s">(1 + i)<sup>{{ num(y1() / y2(), 4) }}</sup> − 1</div>
            </div>
            <div class="kpi bad">
              <div class="k">Regla de tres (mal)</div>
              <div class="v">{{ pct(eqBad(), 3) }}</div>
              <div class="s">i × {{ num(y1() / y2(), 4) }}</div>
            </div>
            <div class="kpi info">
              <div class="k">TEA de las dos</div>
              <div class="v">{{ pct(eqTea(), 2) }}</div>
              <div class="s">Por definición, la equivalente rinde lo mismo en un año</div>
            </div>
          </div>
          <div class="status" [class.warn]="y1() !== y2()">
            <span [innerHTML]="eqText()"></span>
          </div>
        }

        @case ('real') {
          <div class="ctlbar">
            <label class="sld">
              <span>Tasa nominal del período: <b>{{ num(nom(), 0) }}%</b></span>
              <input type="range" min="0" max="200" step="1" [value]="nom()" (input)="nom.set(val($event))" />
            </label>
            <label class="sld">
              <span>Inflación del período: <b>{{ num(inf(), 0) }}%</b></span>
              <input type="range" min="0" max="200" step="1" [value]="inf()" (input)="inf.set(val($event))" />
            </label>
          </div>
          <div class="kpis">
            <div class="kpi" [class.good]="real() > 0.0005" [class.bad]="real() < -0.0005">
              <div class="k">Tasa real (correcta)</div>
              <div class="v">{{ pct(real(), 2) }}</div>
              <div class="s">(1 + nominal) / (1 + inflación) − 1</div>
            </div>
            <div class="kpi">
              <div class="k">Nominal − inflación (aproximación)</div>
              <div class="v">{{ num(nom() - inf(), 2) }}%</div>
              <div class="s">Solo sirve con inflación del 1% o 2%</div>
            </div>
            <div class="kpi" [class.warn]="realErr() > 1">
              <div class="k">Error de restar</div>
              <div class="v">{{ num(realErr(), 2) }} pts</div>
              <div class="s">Crece con la inflación</div>
            </div>
          </div>
          <div class="status" [class.good]="real() > 0.0005" [class.bad]="real() < -0.0005">
            <span [innerHTML]="realText()"></span>
          </div>
        }

        @case ('fx') {
          <div class="ctlbar">
            <label class="sld">
              <span>Rendimiento en pesos: <b>{{ num(rp(), 0) }}%</b></span>
              <input type="range" min="0" max="150" step="1" [value]="rp()" (input)="rp.set(val($event))" />
            </label>
            <label class="sld">
              <span>Suba del dólar en el período: <b>{{ num(dev(), 0) }}%</b></span>
              <input type="range" min="0" max="150" step="1" [value]="dev()" (input)="dev.set(val($event))" />
            </label>
          </div>
          <div class="tw">
            <table class="wt">
              <tr><th></th><th>Inicio</th><th>Final</th></tr>
              <tr><td>Pesos</td><td>{{ money(1000000) }}</td><td>{{ money(1000000 * (1 + rp() / 100)) }}</td></tr>
              <tr><td>Tipo de cambio</td><td>{{ money(1000) }}</td><td>{{ money(1000 * (1 + dev() / 100)) }}</td></tr>
              <tr class="tot"><td>Dólares</td><td>USD 1.000</td><td [class.neg]="usd() < 0" [class.pos]="usd() > 0">USD {{ num(1000 * (1 + usd()), 2) }}</td></tr>
            </table>
          </div>
          <div class="kpis">
            <div class="kpi" [class.good]="usd() > 0.0005" [class.bad]="usd() < -0.0005">
              <div class="k">Rendimiento en dólares</div>
              <div class="v">{{ pct(usd(), 2) }}</div>
              <div class="s">(1 + rend. en pesos) / (1 + suba del dólar) − 1</div>
            </div>
            <div class="kpi info">
              <div class="k">Rendimiento en pesos</div>
              <div class="v">{{ num(rp(), 0) }}%</div>
              <div class="s">El que publica el banco</div>
            </div>
          </div>
          <div class="status" [class.good]="usd() > 0.0005" [class.bad]="usd() < -0.0005">
            <span [innerHTML]="fxText()"></span>
          </div>
        }
      }
    </div>
  `,
  styles: `
    .presets { display: flex; gap: 6px; flex-wrap: wrap; align-items: flex-end; }
    .tw { margin: 12px 0; }
  `,
})
export class TasasDetail {
  /** juego de pestañas a mostrar */
  readonly start = input<'tna' | 'real'>('tna');

  readonly money = money;
  readonly num = num;
  readonly pct = pct;
  readonly val = val;
  readonly freqs = FREQS;
  readonly names = TAB_NAME;
  readonly captions: Record<Tab, string> = {
    tna: 'La tasa que se publica (TNA) contra la que realmente se paga o se cobra (TEA).',
    eq: 'Pasar una tasa efectiva de un plazo a otro: con potencias, no con regla de tres.',
    real: 'Descontar la inflación: la relación es multiplicativa, no una resta.',
    fx: 'Una inversión de $1.000.000 con el dólar a $1.000, medida en dólares al final.',
  };

  readonly tabs = computed<Tab[]>(() => (this.start() === 'tna' ? ['tna', 'eq'] : ['real', 'fx']));
  readonly tab = linkedSignal<Tab>(() => this.start());

  /* ---- TNA → TEA ---- */
  readonly tna = signal(16);
  readonly m = signal(4);
  tea(m: number): number {
    return Math.pow(1 + this.tna() / 100 / m, m) - 1;
  }

  /* ---- equivalentes: y = veces que el período entra en un año ---- */
  readonly e1 = signal(60);
  readonly y1 = signal(1);
  readonly y2 = signal(12);
  readonly eqOk = computed(() => Math.pow(1 + this.e1() / 100, this.y1() / this.y2()) - 1);
  readonly eqBad = computed(() => (this.e1() / 100) * (this.y1() / this.y2()));
  readonly eqTea = computed(() => Math.pow(1 + this.e1() / 100, this.y1()) - 1);
  readonly eqText = computed(() => {
    if (this.y1() === this.y2()) return 'Es el mismo plazo: no hay nada que convertir.';
    const wrongTea = Math.pow(1 + this.eqBad(), this.y2()) - 1;
    return 'Dividir o multiplicar una tasa <strong>efectiva</strong> está mal porque ignora las capitalizaciones de adentro del período. La tasa de la regla de tres (' + pct(this.eqBad(), 3) + ') equivale en realidad a una TEA de <strong>' + pct(wrongTea, 2) + '</strong>, no de ' + pct(this.eqTea(), 2) + '.';
  });

  /* ---- tasa real ---- */
  readonly nom = signal(50);
  readonly inf = signal(40);
  readonly real = computed(() => (1 + this.nom() / 100) / (1 + this.inf() / 100) - 1);
  readonly realErr = computed(() => Math.abs(this.nom() - this.inf() - this.real() * 100));
  readonly realText = computed(() => {
    const r = this.real();
    if (Math.abs(r) < 0.0005) return 'Empatás con la inflación: tenés más pesos, pero compran exactamente lo mismo que antes.';
    return r > 0
      ? 'Ganaste poder de compra: tus pesos compran <strong>' + pct(r, 2) + '</strong> más que al principio. Restando hubieras dicho ' + num(this.nom() - this.inf(), 0) + '%, que sobreestima la ganancia.'
      : 'Tenés más pesos pero <strong>perdiste ' + pct(-r, 2) + '</strong> de poder de compra: la tasa nominal no le ganó a la inflación.';
  });

  /* ---- tipo de cambio ---- */
  readonly rp = signal(40);
  readonly dev = signal(60);
  readonly usd = computed(() => (1 + this.rp() / 100) / (1 + this.dev() / 100) - 1);
  readonly fxText = computed(() => {
    const u = this.usd();
    if (Math.abs(u) < 0.0005) return 'El dólar subió lo mismo que rindió la inversión: terminás con los mismos dólares.';
    return u > 0
      ? 'La inversión le ganó al dólar: terminás con <strong>' + pct(u, 2) + ' más dólares</strong>.'
      : 'Ganaste ' + num(this.rp(), 0) + '% en pesos, pero el dólar subió más: terminás con <strong>' + pct(-u, 2) + ' menos dólares</strong> que al principio. Ganancia en pesos no es ganancia en dólares.';
  });
}
