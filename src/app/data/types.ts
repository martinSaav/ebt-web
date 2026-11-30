/** simuladores disponibles: cada uno es un componente a medida en components/detail */
export type Widget =
  | 'fpp'
  | 'market'
  | 'elasticity'
  | 'inflacion'
  | 'clasificar'
  | 'debehaber'
  | 'iva'
  | 'ledger'
  | 'ratios'
  | 'breakeven'
  | 'interes'
  | 'tasas'
  | 'tasas-real'
  | 'loan'
  | 'van'
  | 'bond'
  | 'actos'
  | 'costos'
  | 'sociedad'
  | 'edc'
  | 'loanshapes'
  | 'quiz'
  | 'quiz2';

export interface Topic {
  title: string;
  html: string;
  widget?: Widget;
}

export interface Section {
  slug: string;
  title: string;
  short: string;
  icon: string;
  color: string;
  tagline: string;
  tag: string;
  topics: Topic[];
}
