import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SECTIONS } from '../data/content';
import { FppDetail } from '../components/detail/fpp-detail';
import { MarketDetail } from '../components/detail/market-detail';
import { ElasticityDetail } from '../components/detail/elasticity-detail';
import { InflacionDetail } from '../components/detail/inflacion-detail';
import { TrainerDetail } from '../components/detail/trainer-detail';
import { IvaDetail } from '../components/detail/iva-detail';
import { LedgerDetail } from '../components/detail/ledger-detail';
import { RatiosDetail } from '../components/detail/ratios-detail';
import { BreakevenDetail } from '../components/detail/breakeven-detail';
import { InteresDetail } from '../components/detail/interes-detail';
import { TasasDetail } from '../components/detail/tasas-detail';
import { LoanDetail } from '../components/detail/loan-detail';
import { VanDetail } from '../components/detail/van-detail';
import { BondDetail } from '../components/detail/bond-detail';
import { QuizDetail } from '../components/detail/quiz-detail';
import { SociedadDetail } from '../components/detail/sociedad-detail';
import { EdcDetail } from '../components/detail/edc-detail';
import { LoanshapesDetail } from '../components/detail/loanshapes-detail';

@Component({
  selector: 'app-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    FppDetail,
    MarketDetail,
    ElasticityDetail,
    InflacionDetail,
    TrainerDetail,
    IvaDetail,
    LedgerDetail,
    RatiosDetail,
    BreakevenDetail,
    InteresDetail,
    TasasDetail,
    LoanDetail,
    VanDetail,
    BondDetail,
    SociedadDetail,
    EdcDetail,
    LoanshapesDetail,
    QuizDetail,
  ],
  template: `
    @if (section(); as sec) {
      <div class="page" [style.--c]="sec.color">
        <header class="sec-head">
          <div class="chip">{{ sec.tag }}</div>
          <h1><span class="icon">{{ sec.icon }}</span> {{ sec.title }}</h1>
          <p class="tagline">{{ sec.tagline }}</p>
        </header>

        @if (sec.topics.length > 1) {
          <nav class="toc">
            @for (t of sec.topics; track $index; let i = $index) {
              <a [routerLink]="['/s', sec.slug]" [fragment]="'t' + i" class="toc-item">
                {{ i + 1 }}. {{ t.title }}
                @if (t.widget) { <span class="play">▶</span> }
              </a>
            }
          </nav>
        }

        @for (t of sec.topics; track $index; let i = $index) {
          <article class="topic" [id]="'t' + i">
            <h2><span class="num">{{ i + 1 }}</span> {{ t.title }}</h2>
            <div class="topic-body" [innerHTML]="t.html"></div>
            <!-- cada simulador se baja recién cuando está por entrar en pantalla -->
            @switch (t.widget) {
              @case ('fpp') {
                @defer (on viewport; prefetch on idle) { <app-fpp-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('market') {
                @defer (on viewport; prefetch on idle) { <app-market-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('elasticity') {
                @defer (on viewport; prefetch on idle) { <app-elasticity-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('inflacion') {
                @defer (on viewport; prefetch on idle) { <app-inflacion-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('clasificar') {
                @defer (on viewport; prefetch on idle) { <app-trainer-detail mode="clasificar" /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('debehaber') {
                @defer (on viewport; prefetch on idle) { <app-trainer-detail mode="debehaber" /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('iva') {
                @defer (on viewport; prefetch on idle) { <app-iva-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('ledger') {
                @defer (on viewport; prefetch on idle) { <app-ledger-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('ratios') {
                @defer (on viewport; prefetch on idle) { <app-ratios-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('breakeven') {
                @defer (on viewport; prefetch on idle) { <app-breakeven-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('interes') {
                @defer (on viewport; prefetch on idle) { <app-interes-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('tasas') {
                @defer (on viewport; prefetch on idle) { <app-tasas-detail start="tna" /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('tasas-real') {
                @defer (on viewport; prefetch on idle) { <app-tasas-detail start="real" /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('loan') {
                @defer (on viewport; prefetch on idle) { <app-loan-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('van') {
                @defer (on viewport; prefetch on idle) { <app-van-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('bond') {
                @defer (on viewport; prefetch on idle) { <app-bond-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('actos') {
                @defer (on viewport; prefetch on idle) { <app-trainer-detail mode="actos" /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('costos') {
                @defer (on viewport; prefetch on idle) { <app-trainer-detail mode="costos" /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('sociedad') {
                @defer (on viewport; prefetch on idle) { <app-sociedad-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('edc') {
                @defer (on viewport; prefetch on idle) { <app-edc-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('loanshapes') {
                @defer (on viewport; prefetch on idle) { <app-loanshapes-detail /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('quiz') {
                @defer (on viewport; prefetch on idle) { <app-quiz-detail [parcial]="1" /> }
                @placeholder { <div class="wph"></div> }
              }
              @case ('quiz2') {
                @defer (on viewport; prefetch on idle) { <app-quiz-detail [parcial]="2" /> }
                @placeholder { <div class="wph"></div> }
              }
            }
          </article>
        }

        <nav class="pager">
          @if (prev(); as p) {
            <a class="pg" [routerLink]="['/s', p.slug]">← {{ p.icon }} {{ p.short }}</a>
          } @else {
            <a class="pg" routerLink="/">← 🏠 Inicio</a>
          }
          @if (next(); as n) {
            <a class="pg next" [routerLink]="['/s', n.slug]">{{ n.icon }} {{ n.short }} →</a>
          } @else {
            <a class="pg next" routerLink="/">🏠 Inicio →</a>
          }
        </nav>
      </div>
    } @else {
      <div class="page">
        <h1>Sección no encontrada</h1>
        <p><a routerLink="/">Volver al inicio</a></p>
      </div>
    }
  `,
  styles: `
    .page { width: calc(50% + 590px); max-width: 100%; margin: 0 auto; padding: 28px 24px 60px; }
    .sec-head { margin-bottom: 22px; }
    .chip {
      display: inline-block;
      font-size: 0.75rem;
      color: var(--c);
      border: 1px solid var(--c);
      border-radius: 14px;
      padding: 3px 12px;
      margin-bottom: 10px;
    }
    h1 { margin: 0 0 6px; font-size: clamp(1.6rem, 4vw, 2.3rem); line-height: 1.2; }
    .icon { margin-right: 4px; }
    .tagline { color: var(--text-dim); margin: 0; font-size: 1.02rem; }

    .toc {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 18px 0 30px;
    }
    .toc-item {
      font-size: 0.82rem;
      color: var(--text-dim);
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 4px 12px;
      transition: color 0.15s, border-color 0.15s;
    }
    .toc-item:hover { color: var(--c); border-color: var(--c); }
    .play { color: var(--c); font-size: 0.7rem; margin-left: 3px; }

    .topic { margin-bottom: 36px; scroll-margin-top: 20px; }
    /* lugar reservado mientras carga un simulador diferido, para que el scroll no salte */
    .wph { min-height: 420px; margin: 18px 0; border: 1px solid var(--border); border-radius: var(--radius); background: var(--panel); }
    .topic h2 {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.25rem;
      border-bottom: 1px solid var(--border);
      padding-bottom: 10px;
      margin: 0 0 14px;
    }
    .num {
      flex-shrink: 0;
      width: 28px;
      height: 28px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--c);
      color: #0d1117;
      font-size: 0.9rem;
      font-weight: 800;
      border-radius: 8px;
    }

    .pager { display: flex; justify-content: space-between; gap: 12px; margin-top: 44px; }
    .pg {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px 18px;
      color: var(--text);
      font-weight: 600;
      transition: border-color 0.15s, transform 0.15s;
    }
    .pg:hover { border-color: var(--c); transform: translateY(-2px); }
    @media (max-width: 640px) { .page { padding: 20px 14px 48px; } }
  `,
})
export class SectionPage {
  // route param binding (withComponentInputBinding)
  readonly slug = input.required<string>();

  readonly section = computed(() => SECTIONS.find((s) => s.slug === this.slug()));

  readonly prev = computed(() => {
    const i = SECTIONS.findIndex((s) => s.slug === this.slug());
    return i > 0 ? SECTIONS[i - 1] : null;
  });

  readonly next = computed(() => {
    const i = SECTIONS.findIndex((s) => s.slug === this.slug());
    return i >= 0 && i < SECTIONS.length - 1 ? SECTIONS[i + 1] : null;
  });
}
