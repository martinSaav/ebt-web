import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { QUESTIONS } from './quiz-data';

/** unidades que toma el segundo parcial (Derecho); todas las demás son del primero */
const SEGUNDO = new Set(['Derecho', 'Contratos', 'Sociedades', 'Trabajo', 'Promoción']);

@Component({
  selector: 'app-quiz-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="anim">
      <div class="head">
        <div class="titles">
          <div class="title">🎯 Quiz del {{ parcial() }}° parcial</div>
          <div class="caption">{{ parcial() === 1 ? 'Economía, contabilidad y finanzas.' : 'Derecho: Constitución, actos jurídicos, contratos, sociedades, trabajo y promoción.' }} Filtrá por unidad o respondé todas.</div>
        </div>
        <div class="score">Aciertos: <b>{{ score() }}</b> / {{ answeredCount() }}</div>
      </div>

      <div class="filters">
        <button class="fchip" [class.on]="filter() === 'all'" (click)="setFilter('all')">Todas ({{ total() }})</button>
        @for (s of sections(); track s.name) {
          <button class="fchip" [class.on]="filter() === s.name" (click)="setFilter(s.name)">{{ s.name }} ({{ s.n }})</button>
        }
      </div>

      @if (finished()) {
        <div class="result">
          <div class="rbig">{{ resultEmoji() }}</div>
          <div class="rscore">{{ score() }} / {{ pool().length }}</div>
          <div class="rmsg">{{ resultMsg() }}</div>
          <button class="restart" (click)="restart()">↺ Reintentar</button>
        </div>
      } @else {
        <div class="progress">
          <div class="pbar"><div class="pfill" [style.width.%]="(idx() / pool().length) * 100"></div></div>
          <span class="pnum">Pregunta {{ idx() + 1 }} de {{ pool().length }}</span>
          <span class="psec">{{ current().sec }}</span>
        </div>

        <div class="qcard">
          <div class="qtext">{{ current().q }}</div>
          <div class="opts">
            @for (o of current().options; track $index; let i = $index) {
              <button
                class="opt"
                [class.correct]="answered() && i === current().correct"
                [class.wrong]="answered() && i === selected() && i !== current().correct"
                [class.locked]="answered()"
                [disabled]="answered()"
                (click)="answer(i)"
              >
                <span class="oletter">{{ letters[i] }}</span>
                <span class="otext">{{ o }}</span>
                @if (answered() && i === current().correct) { <span class="omark ok">✔</span> }
                @if (answered() && i === selected() && i !== current().correct) { <span class="omark no">✗</span> }
              </button>
            }
          </div>

          @if (answered()) {
            <div class="explain" [class.good]="selected() === current().correct">
              <b>{{ selected() === current().correct ? '¡Correcto!' : 'Casi…' }}</b>
              {{ current().explain }}
            </div>
            <div class="qactions">
              <button class="nextb" (click)="next()">
                {{ idx() === pool().length - 1 ? 'Ver resultado →' : 'Siguiente →' }}
              </button>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: `
    .score { background: var(--panel-2); border: 1px solid var(--border); border-radius: 10px; padding: 7px 12px; font-size: 0.85rem; color: var(--text-dim); white-space: nowrap; }
    .score b { color: #7ee787; font-size: 1.05rem; }

    .filters { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
    .fchip { background: var(--panel-2); color: var(--text-dim); border: 1px solid var(--border); border-radius: 16px; padding: 5px 12px; cursor: pointer; font: inherit; font-size: 0.78rem; transition: all 0.15s; }
    .fchip:hover { color: var(--text); border-color: #4a5878; }
    .fchip.on { background: #1f6feb; border-color: #1f6feb; color: #fff; font-weight: 700; }

    .progress { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; flex-wrap: wrap; }
    .pbar { flex: 1; min-width: 120px; height: 8px; background: #10151f; border-radius: 4px; overflow: hidden; border: 1px solid var(--border); }
    .pfill { height: 100%; background: linear-gradient(90deg, #1f6feb, #58a6ff); transition: width 0.3s; }
    .pnum { font-size: 0.78rem; color: var(--text-dim); white-space: nowrap; }
    .psec { font-size: 0.72rem; color: #ffd54f; border: 1px solid #d2992244; border-radius: 12px; padding: 2px 10px; white-space: nowrap; }

    .qcard { background: #10151f; border: 1px solid var(--border); border-radius: 12px; padding: 18px; }
    .qtext { font-size: 1.05rem; font-weight: 600; color: #fff; margin-bottom: 16px; line-height: 1.4; }
    .opts { display: flex; flex-direction: column; gap: 8px; }
    .opt {
      display: flex; align-items: center; gap: 12px; text-align: left;
      background: var(--panel-2); border: 1.5px solid var(--border); border-radius: 10px;
      padding: 12px 14px; cursor: pointer; color: var(--text); font: inherit; font-size: 0.92rem; transition: all 0.15s; width: 100%;
    }
    .opt:hover:not(.locked) { border-color: #1f6feb; background: #232b3e; }
    .opt.locked { cursor: default; }
    .opt.correct { border-color: #2ea043; background: rgba(46, 160, 67, 0.12); }
    .opt.wrong { border-color: #ef5350; background: rgba(239, 83, 80, 0.12); }
    .oletter { flex-shrink: 0; width: 26px; height: 26px; border-radius: 7px; background: #0b0f19; border: 1px solid var(--border); display: inline-flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.85rem; color: var(--text-dim); }
    .opt.correct .oletter { background: #2ea043; color: #fff; border-color: #2ea043; }
    .opt.wrong .oletter { background: #ef5350; color: #fff; border-color: #ef5350; }
    .otext { flex: 1; line-height: 1.4; }
    .omark { flex-shrink: 0; font-weight: 900; font-size: 1.1rem; }
    .omark.ok { color: #7ee787; }
    .omark.no { color: #ef9a9a; }

    .explain { margin-top: 14px; background: rgba(239, 83, 80, 0.08); border-left: 3px solid #ef5350; border-radius: 0 8px 8px 0; padding: 11px 14px; font-size: 0.88rem; line-height: 1.55; color: var(--text); }
    .explain.good { background: rgba(46, 160, 67, 0.1); border-left-color: #2ea043; }
    .explain b { color: #fff; margin-right: 4px; }
    .qactions { display: flex; justify-content: flex-end; margin-top: 14px; }
    .nextb { background: #1f6feb; border: none; color: #fff; font: inherit; font-weight: 700; border-radius: 10px; padding: 10px 20px; cursor: pointer; font-size: 0.92rem; }
    .nextb:hover { background: #388bfd; }

    .result { text-align: center; padding: 30px 16px; }
    .rbig { font-size: 3.4rem; line-height: 1; }
    .rscore { font-size: 2rem; font-weight: 800; color: #ffd54f; margin: 8px 0 4px; font-family: Consolas, monospace; }
    .rmsg { color: var(--text-dim); font-size: 0.95rem; margin-bottom: 20px; }
    .restart { background: var(--panel-2); border: 1px solid var(--border); color: var(--text); font: inherit; font-weight: 700; border-radius: 10px; padding: 10px 22px; cursor: pointer; font-size: 0.92rem; }
    .restart:hover { border-color: #1f6feb; background: #232b3e; }
  `,
})
export class QuizDetail {
  /** 1 = Economía, contabilidad y finanzas; 2 = Derecho */
  readonly parcial = input<1 | 2>(1);
  readonly letters = ['A', 'B', 'C', 'D', 'E'];

  private readonly questions = computed(() => QUESTIONS.filter((q) => SEGUNDO.has(q.sec) === (this.parcial() === 2)));
  readonly total = computed(() => this.questions().length);
  readonly sections = computed(() => {
    const qs = this.questions();
    return [...new Set(qs.map((q) => q.sec))].map((name) => ({ name, n: qs.filter((q) => q.sec === name).length }));
  });

  readonly filter = signal<string>('all');
  readonly idx = signal(0);
  readonly selected = signal<number | null>(null);
  readonly score = signal(0);
  readonly answeredCount = signal(0);
  /** cambia en cada restart para volver a mezclar */
  private readonly shuffleTick = signal(0);

  private shuffle<T>(a: T[]): T[] {
    const out = [...a];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  readonly pool = computed(() => {
    this.shuffleTick();
    const qs = this.questions();
    const base = this.filter() === 'all' ? this.shuffle(qs) : qs.filter((q) => q.sec === this.filter());
    // se mezclan las opciones de cada pregunta: en los datos la correcta es siempre la primera
    return base.map((q) => {
      const order = this.shuffle(q.options.map((_, i) => i));
      return { ...q, options: order.map((i) => q.options[i]), correct: order.indexOf(0) };
    });
  });

  readonly finished = computed(() => this.idx() >= this.pool().length);
  readonly current = computed(() => this.pool()[Math.min(this.idx(), this.pool().length - 1)]);
  readonly answered = computed(() => this.selected() !== null);

  setFilter(s: string): void {
    if (this.filter() === s) return;
    this.filter.set(s);
    this.restart();
  }

  answer(i: number): void {
    if (this.selected() !== null) return;
    this.selected.set(i);
    this.answeredCount.update((n) => n + 1);
    if (i === this.current().correct) this.score.update((n) => n + 1);
  }

  next(): void {
    this.idx.update((n) => n + 1);
    this.selected.set(null);
  }

  restart(): void {
    this.idx.set(0);
    this.selected.set(null);
    this.score.set(0);
    this.answeredCount.set(0);
    this.shuffleTick.update((n) => n + 1);
  }

  resultEmoji(): string {
    const r = this.score() / this.pool().length;
    return r >= 0.9 ? '🏆' : r >= 0.7 ? '🎉' : r >= 0.5 ? '👍' : '📚';
  }
  resultMsg(): string {
    const r = this.score() / this.pool().length;
    if (r >= 0.9) return '¡Listo para el parcial! Dominás las trampas.';
    if (r >= 0.7) return 'Muy bien. Repasá las que fallaste y vas de una.';
    if (r >= 0.5) return 'Vas por buen camino: reforzá los conceptos flojos.';
    return 'A repasar el resumen y volver a intentarlo. ¡Se puede!';
  }
}
