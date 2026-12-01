import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SECTIONS } from '../data/content';

/** las tres unidades del primer parcial y la de Derecho del segundo, con sus secciones */
const UNITS = [
  { name: 'Economía', icon: '🌎', color: '#34d399', slugs: ['economia', 'mercado', 'elasticidad', 'dinero'] },
  { name: 'Contabilidad', icon: '📒', color: '#a78bfa', slugs: ['contabilidad', 'partida-doble', 'analisis'] },
  { name: 'Finanzas', icon: '📈', color: '#ffa657', slugs: ['valor', 'costos', 'tiempo', 'prestamos', 'proyectos', 'maslaton'] },
  { name: 'Derecho', icon: '⚖️', color: '#f778ba', slugs: ['derecho', 'contratos', 'trabajo', 'promocion'] },
];

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="hero">
      <div class="hero-tag">Empresas de Base Tecnológica I · FIUBA · Resumen interactivo</div>
      <h1>Economía, contabilidad, finanzas y derecho <span class="grad">para armar una EBT</span></h1>
      <p class="sub">
        El resumen de los dos parciales, con <strong>{{ widgetCount }} simuladores</strong> para tocar:
        oferta y demanda, el ejercicio EBT I SA asiento por asiento, tasas, préstamos, VAN, bonos,
        actos jurídicos, tipos societarios y la Ley de Economía del Conocimiento. Más parciales reales resueltos
        y un quiz por unidad con cada trampa explicada.
      </p>
      <div class="units">
        @for (u of units; track u.name) {
          <div class="unit" [style.--c]="u.color">
            <div class="uhead"><span>{{ u.icon }}</span> {{ u.name }}</div>
            @for (s of u.sections; track s.slug) {
              <a class="ulink" [routerLink]="['/s', s.slug]">{{ s.icon }} {{ s.short }} <span>→</span></a>
            }
          </div>
        }
      </div>
      <a class="teoria" routerLink="/s/teoria">
        <span class="tbig">🎓 Teoría para el 1° parcial</span>
        <span class="tsub">Las preguntas que siempre se toman, con la respuesta completa: tasa de interés y sistemas de préstamo (6 de 6), cuenta corriente y los activos de Maslatón (5 de 6), bancos, bonos vs acciones, cadena de valor y elasticidad (4 de 6)…</span>
      </a>
      <div class="cta">
        <a class="btn" routerLink="/s/analisis" fragment="t1">📚 Ir al ejercicio EBT I SA</a>
        <a class="btn" routerLink="/s/parciales">📄 Parciales reales</a>
        <a class="btn" routerLink="/s/machete">🧮 Machete de fórmulas</a>
        <a class="btn pri" routerLink="/s/quiz">🎯 Hacer el quiz</a>
      </div>
    </div>

    <h2 class="grid-title">Todas las secciones</h2>
    <div class="grid">
      @for (s of sections; track s.slug) {
        <a class="card" [routerLink]="['/s', s.slug]" [style.--c]="s.color">
          <div class="card-top">
            <span class="card-icon">{{ s.icon }}</span>
            <span class="chip">{{ s.tag }}</span>
          </div>
          <div class="card-title">{{ s.title }}</div>
          <div class="card-tag">{{ s.tagline }}</div>
          <div class="card-meta">
            {{ s.topics.length }} tema{{ s.topics.length === 1 ? '' : 's' }}
            @if (animCount(s.slug); as n) {
              · {{ n }} simulador{{ n > 1 ? 'es' : '' }} ▶
            }
          </div>
        </a>
      }
    </div>
  `,
  styles: `
    .hero {
      text-align: center;
      padding: 40px 16px 26px;
      max-width: 980px;
      margin: 0 auto;
    }
    .hero-tag {
      display: inline-block;
      font-size: 0.8rem;
      color: var(--text-dim);
      border: 1px solid var(--border);
      background: var(--panel);
      border-radius: 20px;
      padding: 5px 14px;
      margin-bottom: 18px;
    }
    h1 { font-size: clamp(1.8rem, 4.6vw, 2.9rem); margin: 0 0 14px; line-height: 1.15; }
    .grad {
      background: linear-gradient(90deg, #34d399, #58a6ff, #a78bfa);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .sub { color: var(--text-dim); font-size: 1.05rem; max-width: 680px; margin: 0 auto 28px; }
    .sub strong { color: var(--text); }

    .units { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; text-align: left; }
    .unit {
      background: var(--panel);
      border: 1px solid var(--border);
      border-top: 3px solid var(--c);
      border-radius: var(--radius);
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .uhead { font-weight: 700; font-size: 1.05rem; color: #fff; margin-bottom: 6px; }
    .ulink {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-dim);
      font-size: 0.9rem;
      padding: 6px 8px;
      border-radius: 8px;
      transition: background 0.15s, color 0.15s;
    }
    .ulink span { margin-left: auto; color: var(--c); opacity: 0; transition: opacity 0.15s; }
    .ulink:hover { background: var(--panel-2); color: var(--text); }
    .ulink:hover span { opacity: 1; }

    .teoria {
      display: block;
      margin: 22px auto 0;
      max-width: 760px;
      text-align: left;
      background: linear-gradient(135deg, rgba(46, 160, 67, 0.16), rgba(31, 111, 235, 0.12));
      border: 1px solid #2ea043;
      border-radius: var(--radius);
      padding: 14px 18px;
      color: var(--text);
      transition: transform 0.15s, box-shadow 0.15s;
    }
    .teoria:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35); }
    .tbig { display: block; font-weight: 800; font-size: 1.1rem; color: #7ee787; margin-bottom: 4px; }
    .tsub { display: block; color: var(--text-dim); font-size: 0.88rem; line-height: 1.45; }
    .cta { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 22px; }
    .btn {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 18px;
      color: var(--text);
      font-weight: 600;
      font-size: 0.92rem;
      transition: border-color 0.15s, transform 0.15s;
    }
    .btn:hover { border-color: var(--accent); transform: translateY(-2px); }
    .btn.pri { background: #1f6feb; border-color: #1f6feb; color: #fff; }

    .grid-title { max-width: 1180px; margin: 40px auto 14px; padding: 0 16px; }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 14px;
      max-width: 1180px;
      margin: 0 auto 56px;
      padding: 0 16px;
    }
    .card {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 18px;
      color: var(--text);
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: transform 0.15s, border-color 0.15s, box-shadow 0.15s;
    }
    .card:hover {
      transform: translateY(-3px);
      border-color: var(--c);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    }
    .card-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .card-icon { font-size: 1.6rem; }
    .chip {
      font-size: 0.7rem;
      color: var(--c);
      border: 1px solid var(--c);
      border-radius: 12px;
      padding: 2px 9px;
      opacity: 0.9;
      white-space: nowrap;
    }
    .card-title { font-weight: 700; font-size: 1.1rem; }
    .card-tag { color: var(--text-dim); font-size: 0.87rem; flex: 1; }
    .card-meta { color: var(--c); font-size: 0.8rem; font-weight: 600; }

    @media (max-width: 1000px) { .units { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 760px) { .units { grid-template-columns: 1fr; } }
  `,
})
export class Home {
  readonly sections = SECTIONS;
  readonly units = UNITS.map((u) => ({ ...u, sections: u.slugs.map((slug) => SECTIONS.find((s) => s.slug === slug)!) }));
  /** simuladores sin contar los quizzes */
  readonly widgetCount = SECTIONS.reduce((n, s) => n + s.topics.filter((t) => t.widget && t.widget !== 'quiz' && t.widget !== 'quiz2').length, 0);

  animCount(slug: string): number {
    const s = SECTIONS.find((x) => x.slug === slug)!;
    return s.topics.filter((t) => t.widget).length;
  }
}
