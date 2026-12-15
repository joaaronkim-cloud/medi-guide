# MediGuide.health

A free, independent California benefits checker. Seven questions, no account, and answers stay in the browser.

## Tech stack

- Next.js App Router
- React
- Tailwind CSS
- TypeScript
- Vercel-ready deployment

## Run locally

Prerequisite: install Node.js 20 or newer so `node` and `npm` are available in your shell.

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push this project to a Git repository.
2. Import the repository into Vercel.
3. Keep the default framework preset for Next.js.
4. Build command: `npm run build`
5. Output setting: leave default for Next.js.
6. Deploy.

## Where things are

- `data/facts.ts`: every number, with its source and check date. Change numbers here only.
- `data/programs.ts`, `data/programText.ts`, `data/quizText.ts`: the words.
- `data/counties.ts`, `data/localHelp.ts`: county offices and clinics.
- `lib/eligibility.ts`: turns answers into a plan. Tests are in `tests/`.

## Check your work

```bash
npm run check
```

That runs lint, types, tests and a build. See `TODO-FOR-AARON.md` for upkeep and optional settings.
