# EBT I — Resumen interactivo

Interactive study site for *Empresas de Base Tecnológica I* (FIUBA): economics,
accounting and finance, with simulators, a step-by-step ledger, practice
exercises and a quiz. The site content is in Spanish.

## Development

```bash
npm install
npx ng serve      # http://localhost:4200
npx ng build      # output in dist/ebt/browser
```

Built with Angular (standalone components and signals). Deployed on Vercel as a
static SPA (see `vercel.json`).
