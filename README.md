# User Directory

A modular JavaScript web application that fetches users and their posts from JSONPlaceholder, supports live search, sorting, favorites, and `localStorage` caching.

Live: https://ytenia.github.io/user-directory/

## Run Locally

```bash
npm install
npm start

Scripts
npm start — serve the app locally
npm run lint — check code quality with ESLint
npm run format — format code with Prettier
npm test — run unit tests with node:test

design phase was the hardest because figuring out how to split the code across modules (`main.js`, `filter.js`, `storage.js`, and `ui.js`) without mixing DOM updates with data logic took careful planning upfront. Once those boundaries were clear, testing and adding features became much easier.
```
