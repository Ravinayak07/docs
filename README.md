# docs
Notes and Documentations

**Live site: https://ravinayak07.github.io/docs/**

Every push to `main` rebuilds the site.

## Add a note

1. Create a `.md` file in a topic folder, for example `Go/concurrency.md`. A new folder becomes a new topic.
2. Commit and push. The site updates about 1 minute later.

The sidebar, the home page cards and the search index are built from the folders, so nothing else needs editing. The file name becomes the title: `system-design-roadmap.md` shows as "System Design Roadmap". A folder with no `.md` file does not appear on the site.

## Preview locally

```
npm install
npm run dev
```

Then open http://localhost:5173/docs/.
