import { Section } from './types';
import { ECONOMIA } from './economia';
import { CONTABILIDAD } from './contabilidad';
import { FINANZAS } from './finanzas';
import { REPASO } from './repaso';

export type { Section, Topic, Widget } from './types';

/* El orden sigue el de la cursada: primero valor tiempo del dinero y
   préstamos, y recién después evaluación de proyectos (que los usa). */
export const SECTIONS: Section[] = [...ECONOMIA, ...CONTABILIDAD, ...FINANZAS, ...REPASO];
