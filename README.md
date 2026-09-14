# CS409 MP2 (Fall 2025)

A React movie browser using the TMDB API, with a movie list and individual detail pages. Built with Create React App, React Router, and Axios.

[Live demo](https://yuyang16z.github.io/mp2/)

## Run locally

```sh
npm ci
cp .env.example .env
npm start
```

Set `REACT_APP_TMDB_KEY` in `.env` to your own TMDB API key. This project uses `/mp2` as its router base path.

```sh
npm run build
```

The production build is written to `build/`. GitHub Pages serves the `gh-pages` branch. Keep the `homepage` setting and router base path aligned with the repository URL when changing deployment paths.

Create React App embeds `REACT_APP_*` values in browser JavaScript. They are visible to site visitors; `.env` and GitHub secrets do not make a frontend API key private. Keep private credentials on a server. Rotate the key previously committed to this repository before reusing it.
