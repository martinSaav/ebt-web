import { Section } from './types';
import { ECONOMIA } from './economia';
import { CONTABILIDAD } from './contabilidad';
import { FINANZAS } from './finanzas';
import { DERECHO } from './derecho';
import { REPASO } from './repaso';
import { TEORIA } from './teoria';

export type { Section, Topic, Widget } from './types';

/* El orden sigue el de la cursada: primero valor tiempo del dinero y
   préstamos, y recién después evaluación de proyectos (que los usa).
   Derecho es la segunda parte de la materia (segundo parcial). */
export const SECTIONS: Section[] = [...ECONOMIA, ...CONTABILIDAD, ...FINANZAS, ...DERECHO, ...TEORIA, ...REPASO];
