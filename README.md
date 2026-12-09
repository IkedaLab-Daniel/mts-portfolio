# Markedrei Sangalang — Portfolio

A newspaper-style portfolio for a writer, opinion editor and communicator, built with React and Vite.

## Run it

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Edit the content

All the words live in `src/data/content.js`: profile, about, editorial experience, articles (full text), projects, skills and education. Change them there and the page updates. Photos are in `public/images/`.

To add another article, copy one of the objects in `articles` and give it a new `slug`. It gets its own reading page at `#/article/<slug>` automatically.

## Structure

- `src/App.jsx`: page order and a small hash router for article pages
- `src/components/`: one file per section (Masthead, Ticker, Hero, About, Editorial, Writing, Projects, Skills, Contact, Footer, ArticlePage)
- `src/index.css`: colours, fonts and the paper textures (grain, halftone dots, ruled lines)

## Publish it

```bash
npm run build
```

This makes a `dist/` folder you can upload to any static host: Netlify (drag and drop `dist/`), Vercel, or GitHub Pages.
# mts-portfolio
