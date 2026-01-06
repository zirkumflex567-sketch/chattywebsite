# Development Management Suite

Offline-first web app that renders Markdown docs, tracks tasks, and generates prompts.

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Host locally

Serve the `dist` folder with any static server.

## GitHub Pages

1. Build the app: `npm run build`
2. Commit and push `dist` to a `gh-pages` branch (or use your preferred deploy workflow).
3. In the repo settings, enable GitHub Pages for that branch.

If you use a custom subpath, set the Base Path in the Settings page so relative Markdown links resolve correctly.
The app uses hash-based routing, so no special server rewrite rules are required.
